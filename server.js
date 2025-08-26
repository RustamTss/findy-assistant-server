import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

// Проверка живости сервера
app.get("/health", (_req, res) => res.status(200).send("ok"));

// OAuth callback из amoCRM
app.get("/oauth/callback", async (req, res) => {
try {
const code = req.query.code;
if (!code) return res.status(400).send("Missing code");

const url = `${process.env.AMO_BASE_URL}/oauth2/access_token`;
const body = {
  client_id: process.env.AMO_CLIENT_ID,
  client_secret: process.env.AMO_CLIENT_SECRET,
  grant_type: "authorization_code",
  code,
  redirect_uri: process.env.AMO_REDIRECT_URI
};

const r = await axios.post(url, body, { headers: { "Content-Type": "application/json" } });
console.log("OAuth tokens:", r.data); // На первом шаге просто логируем
res.status(200).send("OAuth success. Tokens logged on server.");
  } catch (e) {
console.error("OAuth error:", e?.response?.data || e.message);
res.status(500).send("OAuth error");
}
});

// Вебхук входящих сообщений из amoCRM
app.post("/webhook", async (req, res) => {
console.log("Incoming webhook:", JSON.stringify(req.body));
// Позже здесь подключим OpenAI Assistant, Billz и создание сделки.
res.status(200).json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(Server listening on ${PORT}));

