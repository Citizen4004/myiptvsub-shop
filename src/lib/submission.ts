import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import { SITE } from '../data/site';

export interface SubmissionPayload {
  formType: 'contact' | 'checkout';
  name: string;
  email: string;
  phone?: string;
  details: Record<string, string | number | undefined>;
}

export async function handleSubmission(payload: SubmissionPayload) {
  const referenceId = `MIS-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const timestamp = new Date().toISOString();

  const record = {
    referenceId,
    timestamp,
    targetEmail: SITE.email,
    ...payload,
  };

  // Persist audit record locally so no submission is ever silently dropped
  const dir = path.resolve(process.cwd(), 'data', 'submissions');
  await fs.mkdir(dir, { recursive: true });
  await fs.appendFile(path.join(dir, `${payload.formType}.jsonl`), `${JSON.stringify(record)}\n`, 'utf8');

  let deliveryMode = 'recorded';

  // Forward via SMTP to contact@truwavetv.com when SMTP env vars are provided
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (smtpHost && smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: { user: smtpUser, pass: smtpPass },
    });
    await transporter.sendMail({
      from: `"${SITE.brandName}" <${smtpUser}>`,
      to: SITE.email,
      replyTo: payload.email,
      subject: `[${referenceId}] New ${payload.formType} request from ${payload.name}`,
      text: JSON.stringify(record, null, 2),
    });
    deliveryMode = 'smtp';
  }

  // Forward to optional webhook CRM endpoint
  const webhookUrl = process.env.SUBMISSION_WEBHOOK_URL;
  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    if (res.ok) {
      deliveryMode = deliveryMode === 'smtp' ? 'smtp+webhook' : 'webhook';
    }
  }

  return {
    ok: true,
    referenceId,
    timestamp,
    deliveredTo: SITE.email,
    deliveryMode,
  };
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
