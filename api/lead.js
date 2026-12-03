// Vercel Serverless Function: nhận thông tin khách từ landing page và báo ngay vào Telegram.
// Token bot và chat id được đặt trong Vercel (Settings > Environment Variables), KHÔNG để trong mã nguồn.
//   TELEGRAM_BOT_TOKEN  token do @BotFather cấp
//   TELEGRAM_CHAT_ID    id của nhóm hoặc người nhận tin

const esc = (s) =>
  String(s || "")
    .slice(0, 300)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return res.status(500).json({ ok: false, error: "not_configured" });

  let b = req.body;
  if (typeof b === "string") {
    try { b = JSON.parse(b); } catch (e) { b = {}; }
  }
  b = b || {};

  // Bẫy bot: ô ẩn "website" phải để trống.
  if (b.website) return res.status(200).json({ ok: true });

  const name = String(b.name || "").trim();
  const phone = String(b.phone || "").replace(/[\s.\-()]/g, "");
  if (name.length < 2 || name.length > 80) return res.status(400).json({ ok: false, error: "name" });
  if (!/^(\+?84|0)\d{9}$/.test(phone)) return res.status(400).json({ ok: false, error: "phone" });

  const local = phone.replace(/^\+?84/, "0");
  const when = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });

  const lines = [
    "🔔 <b>KHÁCH MỚI - The Infinity</b>",
    "👤 " + esc(name),
    "📞 " + esc(local),
    '💬 <a href="https://zalo.me/' + esc(local) + '">Mở Zalo khách</a>',
  ];
  if (b.need) lines.push("📝 Quan tâm: " + esc(b.need));
  if (b.utm) lines.push("🎯 Nguồn: " + esc(b.utm));
  lines.push("🕒 " + when);

  try {
    const r = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chat,
        text: lines.join("\n"),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: "telegram" });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ ok: false, error: "network" });
  }
};
