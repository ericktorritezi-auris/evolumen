'use strict';
// EvoLumen Corporate: página da palestra, checkout da empresa e confirmação. Tema próprio (theme-corp), só aqui.
const { html, raw } = require('../html');
const { documentShell, flash: flashBox } = require('../layout');
const { renderFooter } = require('../footer');
const { icon } = require('../header');
const { field, csrfInput } = require('./ui');
const { sanitizeHtml } = require('../legal');
const C = require('../courses');
const E = require('../events');

const brl = C.brl;
const MODS = (c) => [...(c.price_cents > 0 ? [['online', c.price_cents]] : []), ...(c.price_presencial_cents > 0 ? [['presencial', c.price_presencial_cents]] : [])];
const priceOf = (c, m) => (m === 'presencial' ? c.price_presencial_cents : c.price_cents);

// O logo da Corporate leva à landing da EvoLumen, não à vitrine do Academy.
const LANDING = 'https://www.evolumen.com.br';

function shell({ cfg, title, content, flash, description = '' }) {
  const body = html`<header class="corp-top"><a href="${LANDING}" class="corp-top__logo" aria-label="EvoLumen Corporate"><img src="/static/img/corporate-escuro.svg" height="34" width="121" alt="EvoLumen Corporate"></a></header>
<main id="conteudo" class="corp-main">${flashBox(flash)}${content}</main>
${renderFooter(cfg)}`;
  return documentShell({ cfg, title, body, robots: 'noindex, nofollow', bodyClass: 'is-public theme-corp', description });
}

const note = (course, m) => (m === 'presencial' ? html`<div class="corp-note"><b>Palestra presencial:</b> ${E.PRESENCIAL_NOTICE}</div>` : '');
const list = (items) => html`<ul class="tick">${items.map((i) => html`<li>${icon('check', 18)}<span>${i}</span></li>`)}</ul>`;
const para = (t) => html`${String(t).split(/\n{2,}/).map((x) => html`<p>${x}</p>`)}`;

function modalityPicker(course, selected, name = 'm') {
  const mods = MODS(course);
  if (mods.length === 1) return html`<input type="hidden" name="${name}" value="${mods[0][0]}"><div class="corp-seg corp-seg--one"><div class="on"><b>${brl(mods[0][1])}</b>${E.modalityLabel(mods[0][0])}</div></div>`;
  return html`<div class="corp-seg" role="radiogroup" aria-label="Modalidade">${mods.map(([m, cents]) => html`<label><input type="radio" name="${name}" value="${m}"${m === selected ? raw(' checked') : ''}><span><b>${brl(cents)}</b>${E.modalityLabel(m)}</span></label>`)}</div>`;
}

function eventPage({ cfg, flash, course: c, preview, open }) {
  const mods = MODS(c);
  const sel = mods[0] ? mods[0][0] : 'online';
  const hasBoth = mods.length === 2;
  const content = html`
${preview ? html`<div class="alert alert--info">Pré-visualização: esta palestra ainda não está publicada.</div>` : ''}
<article class="corp-page">
  <div class="corp-cover">${c.cover_file_id ? html`<img src="/capas/${c.cover_file_id}" alt="">` : ''}<span class="corp-tag">Palestra · para equipes</span></div>
  <div class="corp-wrap">
    <h1>${c.title}</h1>
    ${c.summary ? html`<p class="corp-lead">${c.summary}</p>` : ''}
    <div class="corp-pills">${c.workload_hours ? html`<span>${c.workload_hours} h</span>` : ''}<span>${hasBoth ? 'Online ou presencial' : E.modalityLabel(sel)}</span></div>
  </div>
  <form class="corp-sec corp-sec--buy" method="get" action="/palestras/${c.slug}/comprar">
    <span class="corp-eyebrow">${hasBoth ? 'Escolha como será' : 'Investimento'}</span>
    ${modalityPicker(c, sel)}
    <p class="corp-small">${c.max_installments > 1 ? `Em até ${c.max_installments}x no cartão ou Pix.` : 'Pix ou cartão.'} Valor por palestra.</p>
    ${open ? html`<button class="btn btn--primary btn--lg btn--block" type="submit">Adquira sua palestra</button>` : html`<button class="btn btn--primary btn--lg btn--block" type="button" disabled>Compra em breve</button>`}
    ${hasBoth || sel === 'presencial' ? html`<div class="corp-note"><b>Palestra presencial:</b> ${E.PRESENCIAL_NOTICE}</div>` : ''}
  </form>
  ${c.description || c.description_html ? html`<section class="corp-sec"><span class="corp-eyebrow">Sobre a palestra</span>${c.description_html ? html`<div class="desc">${raw(sanitizeHtml(c.description_html))}</div>` : para(c.description)}</section>` : ''}
  ${c.target_audience ? html`<section class="corp-sec"><span class="corp-eyebrow">Para quem é</span>${para(c.target_audience)}</section>` : ''}
  ${c.learn_items.length ? html`<section class="corp-sec"><span class="corp-eyebrow">O que sua equipe leva</span>${list(c.learn_items)}</section>` : ''}
  ${c.able_items.length ? html`<section class="corp-sec"><span class="corp-eyebrow">Resultados esperados</span>${list(c.able_items)}</section>` : ''}
  <section class="corp-sec"><span class="corp-eyebrow">Como funciona</span>
    <ol class="corp-steps">
      <li><div><b>Escolha ${hasBoth ? 'online ou presencial' : 'a modalidade'}</b><span>E clique em Adquira sua palestra.</span></div></li>
      <li><div><b>Informe os dados da empresa</b><span>CNPJ, ou CPF se preferir.</span></div></li>
      <li><div><b>Pague por Pix ou cartão</b><span>Pagamento seguro pelo Mercado Pago.</span></div></li>
      <li><div><b>Nós entramos em contato</b><span>Para combinar data e detalhes com o RH.</span></div></li>
    </ol></section>
  <section class="corp-sec"><span class="corp-eyebrow">Perguntas frequentes</span><div class="corp-faq">
    ${c.faq.map((f) => html`<details><summary>${f.q}</summary><p>${f.a}</p></details>`)}
    <details><summary>Preciso ter login?</summary><p>Não. Você recebe a confirmação por e-mail e todo o contato é feito pela EvoLumen Corporate.</p></details>
    <details><summary>Posso pedir mais de uma palestra?</summary><p>Sim. Cada palestra é uma compra; para duas, faça duas compras.</p></details>
    <details><summary>A nota fiscal sai em nome da empresa?</summary><p>Usamos os dados informados na compra. A emissão é feita fora da plataforma.</p></details></div></section>
  <section class="corp-sec corp-method"><p>Esta palestra segue o <a href="/metodo-epi">Método EPI: Escuta, Pausa e Integração</a>. É uma experiência educativa e não substitui acompanhamento psicológico ou médico.</p></section>
</article>`;
  return shell({ cfg, title: c.title, description: c.summary || '', content, flash });
}

function checkoutPage({ cfg, csrf, flash, course: c, modality, values = {}, errors = {}, docs }) {
  const v = (k) => (values[k] == null ? '' : values[k]);
  const e = (k) => errors[k] || '';
  const kind = values.kind === 'person' ? 'person' : 'company';
  const method = values.method === 'card' ? 'card' : 'pix';
  const total = priceOf(c, modality);
  const content = html`<article class="corp-wrap corp-check">
    <a class="back" href="/palestras/${c.slug}">← ${c.title}</a>
    <h1>Adquira sua palestra</h1>
    <div class="corp-checkgrid">
    <form method="post" action="/palestras/${c.slug}/comprar" class="form form--grid" novalidate>${csrfInput(csrf)}
      <h2 class="t-card span2">Modalidade</h2>
      <div class="span2">${modalityPicker(c, modality, 'modality')}${e('modality') ? html`<div class="field__msg field__msg--err">${e('modality')}</div>` : ''}</div>
      ${MODS(c).length === 2 ? html`<div class="span2 corp-note"><b>Palestra presencial:</b> ${E.PRESENCIAL_NOTICE}</div>` : (modality === 'presencial' ? html`<div class="span2 corp-note"><b>Palestra presencial:</b> ${E.PRESENCIAL_NOTICE}</div>` : '')}
      <h2 class="t-card span2">Quem está comprando</h2>
      <input class="sr" type="radio" name="kind" id="k-company" value="company"${kind === 'company' ? raw(' checked') : ''}><input class="sr" type="radio" name="kind" id="k-person" value="person"${kind === 'person' ? raw(' checked') : ''}>
      <div class="span2 corp-kind"><label for="k-company">Empresa (CNPJ)</label><label for="k-person">Pessoa física (CPF)</label></div>
      <div class="span2 form form--grid corp-only-company">
        ${field({ id: 'cnpj', label: 'CNPJ', value: v('cnpj'), error: e('cnpj'), inputmode: 'numeric', maxlength: 18 })}
        ${field({ id: 'name', label: 'Razão social', value: v('name'), error: kind === 'company' ? e('name') : '', maxlength: 140 })}
        ${field({ id: 'trade_name', label: 'Nome fantasia (opcional)', value: v('trade_name'), maxlength: 140 })}
        ${field({ id: 'contact', label: 'Nome do responsável', value: v('contact'), error: e('contact'), autocomplete: 'name', maxlength: 120 })}
        ${field({ id: 'role', label: 'Cargo', value: v('role'), error: e('role'), maxlength: 80 })}
        <div class="span2">${field({ id: 'street', label: 'Endereço (rua, número e bairro)', value: v('street'), error: e('street'), autocomplete: 'street-address', maxlength: 200 })}</div>
      </div>
      <div class="span2 form form--grid corp-only-person">
        ${field({ id: 'cpf', label: 'CPF', value: v('cpf'), error: e('cpf'), inputmode: 'numeric', maxlength: 14 })}
        ${field({ id: 'person_name', label: 'Nome completo', value: v('person_name'), error: kind === 'person' ? e('name') : '', autocomplete: 'name', maxlength: 120 })}
        <div class="span2">${field({ id: 'company', label: 'Empresa (opcional)', value: v('company'), maxlength: 140 })}</div>
      </div>
      <div class="span2 form form--grid">
        ${field({ id: 'email', label: 'E-mail', type: 'email', value: v('email'), error: e('email'), autocomplete: 'email', note: 'Enviamos a confirmação e o contato para este e-mail.' })}
        ${field({ id: 'phone', label: 'Telefone / WhatsApp', value: v('phone'), error: e('phone'), autocomplete: 'tel', inputmode: 'tel' })}
        ${field({ id: 'cep', label: 'CEP', value: v('cep'), error: e('cep'), autocomplete: 'postal-code', inputmode: 'numeric' })}
        ${field({ id: 'city', label: 'Cidade', value: v('city'), error: e('city') })}
        ${field({ id: 'state', label: 'UF', value: v('state'), error: e('state'), maxlength: 2, placeholder: 'SP' })}
        ${field({ id: 'desired_date', label: 'Data pretendida (opcional)', type: 'date', value: v('desired_date'), error: e('desired_date'), note: 'É só uma preferência. A data é combinada depois.' })}
        <div class="span2 field"><label for="notes">Observações (opcional)</label><textarea id="notes" name="notes" rows="3" maxlength="800">${v('notes')}</textarea></div>
      </div>
      <h2 class="t-card span2">Forma de pagamento</h2>
      <fieldset class="span2 paychoice"><legend class="sr">Forma de pagamento</legend>
        <label class="paychoice__opt"><input type="radio" name="method" value="pix"${method === 'pix' ? raw(' checked') : ''}><span><b>Pix</b><small>Aprovação em instantes. O código vale ${cfg.pixMinutes} minutos.</small></span></label>
        <label class="paychoice__opt"><input type="radio" name="method" value="card"${method === 'card' ? raw(' checked') : ''}><span><b>Cartão de crédito</b><small>Em até ${c.max_installments}x. Você paga no ambiente seguro do Mercado Pago.</small></span></label>
        ${e('method') ? html`<div class="field__msg field__msg--err">${e('method')}</div>` : ''}
      </fieldset>
      <div class="span2 field${e('accept') ? ' field--err' : ''}"><label class="check"><input type="checkbox" name="accept" value="1"${values.accept ? raw(' checked') : ''}><span>Li e aceito os <a href="/termos" target="_blank" rel="noopener">Termos de uso</a> (${docs.terms.version}) e a <a href="/privacidade" target="_blank" rel="noopener">Política de privacidade</a> (${docs.privacy.version}).</span></label>
        ${e('accept') ? html`<div class="field__msg field__msg--err">${e('accept')}</div>` : ''}</div>
      <div class="span2"><button class="btn btn--primary btn--lg btn--block" type="submit">Ir para o pagamento · ${brl(total)}</button>
        <p class="muted small">Em caso de cancelamento, o reembolso é feito pela EvoLumen Corporate. A nota fiscal é emitida com os dados informados.</p></div>
    </form>
    <aside class="corp-side"><div class="card"><span class="corp-eyebrow">Resumo</span><h2 class="t-card">${c.title}</h2>
      <p class="muted small">Palestra · ${E.modalityLabel(modality)}${c.workload_hours ? ` · ${c.workload_hours} h` : ''}</p>
      <ul class="sumlist"><li class="sumlist__total"><span>Total</span><b>${brl(total)}</b></li></ul></div></aside>
    </div></article>`;
  return shell({ cfg, title: 'Adquira sua palestra', content, flash });
}

const maskEmail = (e) => String(e || '').replace(/^(.{2})[^@]*(@.*)$/, '$1•••$2');
const STATUS = { refused: 'O pagamento não foi aprovado', expired: 'O Pix venceu', cancelled: 'O pagamento não foi concluído' };

function orderPage({ cfg, order, course, simulated }) {
  const s = order.status; const o = order;
  let body;
  if (s === 'approved') {
    body = html`<div class="verify verify--ok"><div class="corp-ok">${icon('check', 30)}</div><span class="corp-eyebrow">Pagamento aprovado</span><h1>Tudo certo!</h1>
      <p class="lead">Recebemos o pagamento da palestra <b>${course.title}</b> (${E.modalityLabel(o.modality)}).</p>
      <p class="muted">Enviamos a confirmação para <b>${maskEmail(o.buyer.email)}</b>. Em breve a EvoLumen Corporate entra em contato para combinar data e detalhes com o RH. Não é preciso criar conta.</p>
      ${note(course, o.modality)}</div>`;
  } else if (s === 'pending' && o.method === 'pix') {
    const mins = o.pix_expires_at ? Math.max(0, Math.ceil((new Date(o.pix_expires_at) - Date.now()) / 60000)) : 0;
    body = html`<div class="verify" data-order-poll="/pedido/${o.public_id}/status"><span class="corp-eyebrow">Pague com Pix</span><h1>${brl(o.price_cents)}</h1>
      <p class="muted">Abra o app do banco, escolha Pix e leia o QR Code ou use o “copia e cola”. A confirmação aparece aqui sozinha.</p>
      ${o.pix_qr_base64 ? html`<img class="pixqr" src="data:image/png;base64,${o.pix_qr_base64}" width="240" height="240" alt="QR Code do Pix">` : ''}
      <div class="pixcode"><textarea readonly rows="3" id="pixcode" aria-label="Pix copia e cola">${o.pix_code}</textarea><button type="button" class="btn btn--outline" data-copy="pixcode">Copiar código</button></div>
      <p class="small muted" data-pix-left="${o.pix_expires_at ? new Date(o.pix_expires_at).toISOString() : ''}">Vale por mais ${mins} ${mins === 1 ? 'minuto' : 'minutos'}.</p>
      ${simulated ? html`<div class="alert alert--info">Modo de teste: o pagamento é simulado pelo administrador.</div>` : ''}</div>`;
  } else if (s === 'pending') {
    body = html`<div class="verify" data-order-poll="/pedido/${o.public_id}/status"><span class="corp-eyebrow">Pagamento com cartão</span><h1>${brl(o.price_cents)}</h1>
      ${o.checkout_url ? html`<p class="muted">Você vai pagar no ambiente seguro do Mercado Pago. Os dados do cartão não passam por aqui.</p>
        <div class="row row--center"><a class="btn btn--primary btn--lg" id="paygo" href="${o.checkout_url}" rel="noopener">Pagar com cartão</a></div>
        <p class="small muted">Depois de pagar, volte aqui: a confirmação aparece sozinha.</p>`
      : html`<div class="alert alert--info">Modo de teste: o pagamento com cartão é simulado pelo administrador.</div>`}</div>`;
  } else if (s === 'refunded' || s === 'charged_back') {
    body = html`<div class="verify verify--bad"><span class="corp-eyebrow">${s === 'refunded' ? 'Reembolsado' : 'Estornado'}</span><h1>Este pagamento foi devolvido</h1><p class="muted">A palestra foi cancelada e o valor volta pela mesma forma de pagamento.</p></div>`;
  } else {
    body = html`<div class="verify verify--bad"><span class="corp-eyebrow">${STATUS[s] || 'Pedido'}</span><h1>${STATUS[s] || 'O pagamento não foi concluído'}</h1>
      <p class="muted">Nada foi cobrado. Você pode tentar de novo quando quiser.</p><div class="row row--center"><a class="btn btn--primary btn--lg" href="/palestras/${course.slug}/comprar?m=${o.modality || 'online'}">Tentar de novo</a></div></div>`;
  }
  const content = html`<article class="corp-wrap corp-order center"><a class="back" href="/palestras/${course.slug}">← ${course.title}</a>${body}</article>`;
  return shell({ cfg, title: 'Seu pedido', content });
}

module.exports = { eventPage, checkoutPage, orderPage };
