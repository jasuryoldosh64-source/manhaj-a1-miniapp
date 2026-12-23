// Mutqin Ta'lim boti. Token shu faylda EMAS: Vercel > Settings > Environment Variables > BOT_TOKEN
import { createHash } from "node:crypto";

const SITE = "https://manhaj-a1-miniapp.vercel.app";

/* ====== MATNLAR: shu yerni o'zgartirsangiz, bot yozuvi o'zgaradi ====== */
const TEXT = {
  tavsif: "Mutqin Ta’lim — arab tilini o‘rganish platformasi.\n\n📚 Rasmli va ovozli kitoblar\n🎧 So‘zma-so‘z subtitrli videolar\n🗣 Gapirish va talaffuz mashqlari\n🌴 Vazifa bajarib, bog‘ o‘stirasiz\n\nBoshlash uchun START ni bosing 👇",
  qisqa: "Arab tilini o‘rganish platformasi",
  bosh: ism => `Assalomu alaykum, <b>${ism}</b>! 👋\n\n<b>Mutqin Ta’lim</b> — arab tilini o‘rganish platformasiga xush kelibsiz.\n\nPlatformani ochish uchun pastdagi tugmani bosing. Birinchi marta kirsangiz, avval «Qanday kiraman?» bo‘limini o‘qing.`,
  kitob: "📚 <b>Kitoblar</b>\n\n1. <b>Mabdaul qiroa</b>\n— Rasmli matnlar, 3 qism, 169 dars.\n\n2. <b>Najot ut-tolib</b>\n— A1 dan C2 gacha darslar va matnlar.\n\n3. <b>Durus ush-shifohiyya</b>\n— Og‘zaki nutq, 2 qism, 100 dars.\n\n4. <b>Og‘zaki imtihon</b>\n— Savol-javoblar, tinglash va yodlash.\n\n5. <b>Arabcha hikoyalar</b>\n— A2–B1 daraja, mashqlari bilan.\n\nJami 16 ta kitob va qo‘llanma.",
  bolim: "🧩 <b>Bo‘limlar</b>\n\n📖 <b>Kitoblar</b> — matn, ovoz, lug‘at va test.\n🎬 <b>Videolar</b> — so‘zni bossangiz, tarjimasi chiqadi.\n🗣 <b>Mashq</b> — suhbat, talaffuz, alifbo va o‘yinlar.\n🕯 <b>Sham</b> — diqqat bilan o‘qish taymeri.\n🌴 <b>Bog‘im</b> — vazifa bajarasiz, dinor yig‘asiz, bog‘ o‘stirasiz.",
  kirish: "🔑 <b>Qanday kiraman?</b>\n\n1. «Platformani ochish» ni bosing.\n2. «Ro‘yxatdan o‘tish» da ism, email va parol yozing.\n3. «Ruxsat so‘rash» ni bosing.\n4. Admin ruxsat bergach, platforma ochiladi.\n\nParolingizni eslab qoling va uni hech kimga, shu botga ham yozmang.",
  boshqa: "Men yozishmalarga javob bera olmayman 🙂\nKerakli bo‘limni pastdan tanlang:"
};
/* ====================================================================== */

const OPEN = { text: "🚀 Platformani ochish", web_app: { url: SITE } };
const MENU = { inline_keyboard: [[OPEN], [{ text: "📚 Kitoblar", callback_data: "kitob" }, { text: "🧩 Bo‘limlar", callback_data: "bolim" }], [{ text: "🔑 Qanday kiraman?", callback_data: "kirish" }]] };
const BACK = { inline_keyboard: [[OPEN], [{ text: "⬅️ Orqaga", callback_data: "bosh" }]] };
const esc = s => String(s || "do‘stim").slice(0, 60).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default async function handler(req, res) {
  const token = (process.env.BOT_TOKEN || "").trim();
  if (!token) return res.status(500).send("BOT_TOKEN qo'yilmagan. Vercel > Settings > Environment Variables ga qo'shing va qayta deploy qiling.");
  const secret = createHash("sha256").update("mutqin:" + token).digest("hex");
  const tg = async (method, body) => {
    const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return r.json();
  };

  /* Sahifani brauzerda bir marta ochish botni ulaydi */
  if (req.method === "GET") {
    try {
      const steps = [
        ["Ulanish", "setWebhook", { url: SITE + "/api/bot", secret_token: secret, allowed_updates: ["message", "callback_query"] }],
        ["Tavsif", "setMyDescription", { description: TEXT.tavsif }],
        ["Qisqa tavsif", "setMyShortDescription", { short_description: TEXT.qisqa }],
        ["Buyruqlar", "setMyCommands", { commands: [{ command: "start", description: "Bosh menyu" }, { command: "kitoblar", description: "Kitoblar ro‘yxati" }, { command: "yordam", description: "Qanday kiraman?" }] }],
        ["Platforma tugmasi", "setChatMenuButton", { menu_button: { type: "web_app", text: "Platforma", web_app: { url: SITE } } }]
      ];
      const out = [];
      for (const [name, method, body] of steps) { const j = await tg(method, body); out.push((j.ok ? "✅ " : "❌ ") + name + (j.ok ? "" : ": " + j.description)); }
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      return res.status(200).send(out.join("\n"));
    } catch (e) { return res.status(502).send("Telegram bilan aloqa bo'lmadi. Qayta urinib ko'ring."); }
  }

  /* Faqat Telegramdan kelgan so'rov qabul qilinadi */
  if (req.headers["x-telegram-bot-api-secret-token"] !== secret) return res.status(401).send("no");
  try {
    const { message: m, callback_query: q } = req.body || {};
    if (q) {
      await tg("answerCallbackQuery", { callback_query_id: q.id });
      const k = q.data, text = k === "bosh" ? TEXT.bosh(esc(q.from.first_name)) : ["kitob", "bolim", "kirish"].includes(k) ? TEXT[k] : null;
      if (text && q.message) await tg("editMessageText", { chat_id: q.message.chat.id, message_id: q.message.message_id, text, parse_mode: "HTML", reply_markup: k === "bosh" ? MENU : BACK });
    } else if (m && m.chat.type === "private") {
      const c = (m.text || "").split(/[\s@]/)[0], [text, kb] = c === "/start" ? [TEXT.bosh(esc(m.from.first_name)), MENU] : c === "/kitoblar" ? [TEXT.kitob, BACK] : c === "/yordam" ? [TEXT.kirish, BACK] : [TEXT.boshqa, MENU];
      await tg("sendMessage", { chat_id: m.chat.id, text, parse_mode: "HTML", reply_markup: kb });
    }
  } catch (e) { console.error(e.message); }
  return res.status(200).send("ok");
}
