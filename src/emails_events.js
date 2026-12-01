'use strict';
// E-mails das palestras (EvoLumen Corporate): visual próprio, fundo papel, marca em noite e dourado.
const { esc } = require('./html');
const E = require('./events');

const brl = (c) => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function layout({ title, intro, bodyHtml = '', outro }) {
  return `<!doctype html><html lang="pt-BR"><body style="margin:0;background:#FBFAF7;font-family:Arial,Helvetica,sans-serif;color:#141311">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FBFAF7"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #E2CDB0;border-radius:14px;overflow:hidden">
<tr><td style="background:#141311;padding:22px 28px;color:#E2CDB0;font-size:20px;letter-spacing:.5px">Evo<b>Lumen</b> <span style="font-size:11px;letter-spacing:3px;color:#C2A367">CORPORATE</span></td></tr>
<tr><td style="height:4px;background:#C2A367;font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="padding:30px 28px 24px">
<h1 style="margin:0 0 14px;font-size:22px;font-weight:600;color:#141311">${esc(title)}</h1>
<p style="margin:0 0 14px;font-size:15px;line-height:1.6">${intro}</p>
${bodyHtml}
${outro ? `<p style="margin:18px 0 0;font-size:13px;line-height:1.6;color:#5C5A55">${outro}</p>` : ''}
</td></tr>
<tr><td style="padding:16px 28px 24px;border-top:1px solid #E2CDB0;font-size:12px;color:#5C5A55;line-height:1.6;background:#FAF2E5">EvoLumen Corporate · Palestras para empresas.<br>Mais um produto Belle Planner.</td></tr>
</table></td></tr></table></body></html>`;
}

const table = (rows) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 4px;font-size:14px">${rows.map(([k, v]) => `<tr><td style="padding:7px 10px 7px 0;color:#7D6534;vertical-align:top;width:34%;border-bottom:1px solid #F0E6D6">${esc(k)}</td><td style="padding:7px 0;border-bottom:1px solid #F0E6D6;vertical-align:top">${esc(v)}</td></tr>`).join('')}</table>`;
const notice = (order) => (order.modality === 'presencial' ? `<p style="margin:14px 0 0;padding:12px 14px;background:#FAF2E5;border-left:3px solid #C2A367;font-size:13.5px;line-height:1.55"><b style="color:#7D6534">Palestra presencial:</b> ${esc(E.PRESENCIAL_NOTICE)}</p>` : '');
const orderRows = (course, order) => [['Palestra', course.title], ['Modalidade', E.modalityLabel(order.modality)], ['Valor pago', brl(order.paid_cents || order.price_cents)], ['Pedido', order.public_id]];

function buyerApproved(cfg, { course, order }) {
  const b = order.buyer;
  const first = esc(String(b.contact || b.name).split(' ')[0]);
  return {
    subject: `Pagamento confirmado: ${course.title}`, template: 'palestra_comprador',
    html: layout({ title: 'Pagamento confirmado', intro: `Olá, ${first}. Recebemos o pagamento da palestra <b>${esc(course.title)}</b>. Muito obrigado pela confiança.`,
      bodyHtml: table(orderRows(course, order)) + notice(order),
      outro: 'Em breve a equipe da EvoLumen Corporate entra em contato por este e-mail e por telefone para combinar data e detalhes com o RH. A nota fiscal é emitida com os dados informados na compra. Não é necessário criar conta nem fazer login.' }),
    text: `Olá, ${first}. Recebemos o pagamento da palestra ${course.title} (${E.modalityLabel(order.modality)}, ${brl(order.paid_cents || order.price_cents)}). Em breve a EvoLumen Corporate entra em contato para combinar data e detalhes.${order.modality === 'presencial' ? ' ' + E.PRESENCIAL_NOTICE : ''}`,
  };
}

function adminSale(cfg, { course, order }) {
  return {
    subject: `Nova palestra contratada: ${course.title} (${E.modalityLabel(order.modality)})`, template: 'palestra_admin',
    html: layout({ title: 'Nova palestra contratada', intro: `<b>${esc(order.buyer.name)}</b> pagou a palestra <b>${esc(course.title)}</b>. Entre em contato para combinar data e detalhes.`,
      bodyHtml: table([...orderRows(course, order), ...E.buyerRows(order.buyer)]) + notice(order),
      outro: 'Nota fiscal: emita fora do sistema com os dados acima.' }),
    text: `Nova palestra contratada: ${course.title} (${E.modalityLabel(order.modality)}, ${brl(order.paid_cents || order.price_cents)}).\n${E.buyerRows(order.buyer).map(([k, v]) => `${k}: ${v}`).join('\n')}`,
  };
}

function refundDone(cfg, { course, order }) {
  const b = order.buyer;
  const first = esc(String(b.contact || b.name).split(' ')[0]);
  const amount = brl(order.paid_cents || order.price_cents);
  return {
    subject: `Reembolso realizado: ${course.title}`, template: 'palestra_reembolso',
    html: layout({ title: 'Reembolso realizado', intro: `Olá, ${first}. A palestra <b>${esc(course.title)}</b> foi cancelada e devolvemos <b>${esc(amount)}</b>.`,
      outro: 'O valor volta pela mesma forma de pagamento. O prazo para aparecer na fatura ou na conta depende do banco ou do cartão.' }),
    text: `Olá, ${first}. A palestra ${course.title} foi cancelada e devolvemos ${amount}. O prazo para o valor aparecer depende do banco ou do cartão.`,
  };
}

function pixExpired(cfg, { name, course, retryUrl }) {
  const first = esc(String(name || '').split(' ')[0]);
  return {
    subject: `Seu Pix venceu: ${course.title}`, template: 'pix_vencido',
    html: layout({ title: 'Seu Pix venceu', intro: `Olá, ${first}. O Pix da palestra <b>${esc(course.title)}</b> venceu antes de ser pago. Nada foi cobrado.`,
      bodyHtml: `<p style="margin:22px 0"><a href="${esc(retryUrl)}" style="display:inline-block;background:#C2A367;color:#141311;font-weight:700;text-decoration:none;border-radius:12px;padding:14px 26px;font-size:15px">Tentar de novo</a></p>`,
      outro: 'Se você já pagou, não se preocupe: a confirmação pode levar alguns minutos e chega por e-mail.' }),
    text: `Olá, ${name}. O Pix da palestra ${course.title} venceu sem pagamento. Nada foi cobrado. Tente de novo: ${retryUrl}`,
  };
}

module.exports = { buyerApproved, adminSale, refundDone, pixExpired };
