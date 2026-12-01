'use strict';
// Envio de e-mails pelo Resend. Em teste, guarda na memória em vez de enviar.
const db = require('./db');
const log = require('./logger');

const memory = [];
const clean = (s) => String(s || '').replace(/[\r\n]+/g, ' ').trim();

// Canal 'corporate' (palestras): conta, chave e remetente próprios. Se não estiverem configurados, cai no envio comum.
const channelOf = (cfg, channel) => (channel === 'corporate' && cfg.corpResendApiKey && cfg.corpResendFrom
  ? { key: cfg.corpResendApiKey, from: cfg.corpResendFrom.trim(), brand: 'EvoLumen Corporate', replyTo: String(cfg.corpReplyTo || '').trim() }
  : { key: cfg.resendApiKey, from: String(cfg.resendFrom || '').trim(), brand: 'EvoLumen Academy', replyTo: '' });

function fromHeader(cfg, channel) {
  const ch = channelOf(cfg, channel);
  return ch.from.includes('<') ? ch.from : `${ch.brand} <${ch.from}>`;
}

async function logRow(to, subject, template, status, providerId, error) {
  try {
    await db.q('INSERT INTO email_log (to_email, subject, template, status, provider_id, error) VALUES ($1,$2,$3,$4,$5,$6)',
      [to, subject, template, status, providerId || null, error ? String(error).slice(0, 300) : null]);
  } catch (e) { log.error('email_log_falhou', { error: e.message }); }
}

async function send(cfg, { to, subject, html, text, template, attachments, channel }) {
  const ch = channelOf(cfg, channel);
  to = clean(to); subject = clean(subject);
  if (cfg.mailTransport === 'memory') {
    memory.push({ to, subject, html, text, template, attachments: (attachments || []).map((a) => ({ filename: a.filename, bytes: a.content.length })) });
    await logRow(to, subject, template, 'sent', 'memory');
    return { ok: true };
  }
  if (!ch.key || !ch.from) {
    log.warn('email_nao_enviado_sem_configuracao', { template });
    await logRow(to, subject, template, 'skipped', null, 'RESEND_API_KEY ou RESEND_FROM_EMAIL ausente');
    return { ok: false, skipped: true };
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${ch.key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: fromHeader(cfg, channel), ...(ch.replyTo ? { reply_to: ch.replyTo } : {}), to: [to], subject, html, text, ...(attachments && attachments.length ? { attachments: attachments.map((a) => ({ filename: a.filename, content: a.content.toString('base64') })) } : {}) }),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(`Resend ${res.status}: ${data.message || data.name || 'erro'}`);
    await logRow(to, subject, template, 'sent', data.id);
    return { ok: true, id: data.id };
  } catch (e) {
    log.error('email_falhou', { template, error: e.message });
    await logRow(to, subject, template, 'failed', null, e.message);
    return { ok: false, error: e.message };
  } finally { clearTimeout(timer); }
}

module.exports = { send, memory, fromHeader };
