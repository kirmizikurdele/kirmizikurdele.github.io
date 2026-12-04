// Toplu duyuru bildirimi (herkese). push-gonder ile aynı app_secret anahtarlarını kullanır.
// Çağrı: başlık x-push-secret = app_secret.push ; gövde {title, body, url, dry}
// dry=true (varsayılan) -> kimseye gönderilmez, sadece kaç abone olduğunu söyler.
import { createClient } from "jsr:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

Deno.serve(async (req) => {
  try {
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: sec } = await sb.from("app_secret").select("k,v");
    const S: Record<string, string> = {};
    (sec || []).forEach((r: { k: string; v: string }) => (S[r.k] = r.v));
    if (!S.push || req.headers.get("x-push-secret") !== S.push) return new Response("yetkisiz", { status: 401 });
    const b = await req.json().catch(() => ({}));
    const title = String(b.title || "Kırmızı Kurdele").slice(0, 80);
    const body = String(b.body || "").slice(0, 160);
    const url = String(b.url || "/#akis");
    const dry = b.dry !== false;
    const { data: subs } = await sb.from("push_subs").select("id,endpoint,p256dh,auth,user_id");
    const toplam = subs?.length ?? 0;
    const kisi = new Set((subs || []).map((s: { user_id: string }) => s.user_id)).size;
    if (dry || !body) return new Response(JSON.stringify({ dry: true, abone: toplam, kisi }), { headers: { "Content-Type": "application/json" } });
    webpush.setVapidDetails("mailto:betul.m.donmez@gmail.com", S.vapid_public, S.vapid_private);
    const payload = JSON.stringify({ title, body, url });
    let ok = 0, silinen = 0;
    for (const s of subs || []) {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 86400 });
        ok++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) { await sb.from("push_subs").delete().eq("id", s.id); silinen++; }
      }
    }
    return new Response(JSON.stringify({ gonderilen: ok, temizlenen: silinen }), { headers: { "Content-Type": "application/json" } });
  } catch (e) {
    return new Response("hata " + String((e as Error).message || e), { status: 500 });
  }
});
