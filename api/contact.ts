import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";
import formidable, { File } from "formidable";
import { readFile } from "fs/promises";

const MAX_ATTACHMENT_SIZE_BYTES = 10 * 1024 * 1024;

function getTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error("Contact email is not configured on the server.");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

function parseForm(req: VercelRequest): Promise<{ fields: formidable.Fields; files: formidable.Files }> {
  return new Promise((resolve, reject) => {
    const form = formidable({ maxFileSize: MAX_ATTACHMENT_SIZE_BYTES });
    form.parse(req, (err, fields, files) => {
      if (err) reject(err);
      else resolve({ fields, files });
    });
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { fields, files } = await parseForm(req);

    const senderEmail = String(fields.senderEmail?.[0] || fields.senderEmail || "").trim();
    const subject = String(fields.subject?.[0] || fields.subject || "").trim();
    const message = String(fields.message?.[0] || fields.message || "").trim();

    if (!senderEmail || !subject || !message) {
      return res.status(400).json({
        error: "Sender email, title, and body are required.",
      });
    }

    const transporter = getTransport();

    let attachments: { filename: string; content: Buffer; contentType?: string }[] | undefined;
    const maybeFile = files.attachment?.[0] || files.attachment;

    if (maybeFile && typeof maybeFile === "object" && "filepath" in maybeFile) {
      const file = maybeFile as File;
      if (file.size > MAX_ATTACHMENT_SIZE_BYTES) {
        return res.status(413).json({
          error: "Attachment must be 10MB or smaller.",
        });
      }

      const buffer = await readFile(file.filepath);
      attachments = [
        {
          filename: file.originalFilename || "attachment",
          content: buffer,
          contentType: file.mimetype || undefined,
        },
      ];
    }

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.CONTACT_TO || "afrigentic@gmail.com",
      replyTo: senderEmail,
      subject: `[Afrigentic Contact] ${subject}`,
      text: `Sender: ${senderEmail}\n\n${message}`,
      html: `<p><strong>Sender:</strong> ${senderEmail}</p><p>${message.replace(/\n/g, "<br />")}</p>`,
      attachments,
    });

    return res.status(200).json({ message: "Message sent successfully." });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to send message right now.";
    return res.status(500).json({ error: message });
  }
}
