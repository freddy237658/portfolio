// ---------------------------------------------------------------
// Fonction serveur Vercel : POST /api/contact
// Reçoit le formulaire de contact et l'envoie par email via Gmail.
// Les identifiants restent côté serveur (variables d'environnement) :
//   GMAIL_USER          adresse Gmail qui envoie le message
//   GMAIL_APP_PASSWORD  mot de passe d'application Google (16 lettres)
//   CONTACT_TO          (facultatif) adresse de réception, sinon GMAIL_USER
// ---------------------------------------------------------------
import nodemailer from "nodemailer";

const LIMITS = { name: 100, email: 150, phone: 30, subject: 150, message: 2000 };

// Nettoie un champ ; les champs sur une ligne perdent leurs retours à la ligne.
const clean = (value, multiline = false) => {
  const text = typeof value === "string" ? value.trim() : "";
  return multiline ? text : text.replace(/[\r\n]+/g, " ");
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};

  // Champ piège rempli : c'est un robot, on répond "ok" sans rien envoyer.
  if (body.website) return res.status(200).json({ ok: true });

  const form = {
    name: clean(body.name),
    email: clean(body.email),
    phone: clean(body.phone),
    subject: clean(body.subject),
    message: clean(body.message, true),
  };

  const tooLong = Object.keys(LIMITS).some((k) => form[k].length > LIMITS[k]);
  const validEmail = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(form.email);
  const validPhone = !form.phone || /^\+?[\d\s().-]{6,}$/.test(form.phone);
  if (!form.name || !form.message || !validEmail || !validPhone || tooLong) {
    return res.status(400).json({ error: "invalid_form" });
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    console.error("GMAIL_USER ou GMAIL_APP_PASSWORD manquant.");
    return res.status(500).json({ error: "not_configured" });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: process.env.SMTP_SECURE !== "false",
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s/g, "") },
    });

    await transporter.sendMail({
      from: { name: "Portfolio Freddy Nya", address: GMAIL_USER },
      to: CONTACT_TO || GMAIL_USER,
      replyTo: { name: form.name, address: form.email }, // "Répondre" écrit au visiteur
      subject: `[Portfolio] ${form.subject || `Message de ${form.name}`}`,
      text: [
        `Nom : ${form.name}`,
        `Email : ${form.email}`,
        `Téléphone : ${form.phone || "non renseigné"}`,
        `Sujet : ${form.subject || "non renseigné"}`,
        "",
        form.message,
      ].join("\n"),
    });
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Envoi de l'email impossible :", error);
    return res.status(502).json({ error: "send_failed" });
  }
}
