'use strict';
const { html, raw } = require('../html');
const { shellApp, lumen } = require('../layout');
const { icon } = require('../header');
const { field, csrfInput } = require('./ui');
const { titleRow } = require('./student');
const C = require('../courses');
const files = require('../files');
const { sanitizeHtml } = require('../legal');
const tviews = require('./tracking');

const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : '');
const isoDate = (d) => (d ? new Date(d).toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' }) : '');
const shell = (ctx, title, content, path = '/admin/cursos') => shellApp({ cfg: ctx.cfg, user: ctx.user, csrf: ctx.csrf, flash: ctx.flash, path, title, content });

const EYE = raw('<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>');
const CAP = raw('<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5L2 9z"/><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5"/><path d="M22 9v5"/></svg>');
function tabs(course, active) {
  const dl = C.typeOf(course) === 'download';
  if (C.typeOf(course) === 'event') return html`<nav class="tabs" aria-label="Seções da palestra"><a href="/admin/cursos/${course.id}" class="is-active" aria-current="page">Dados da palestra</a>
    <span class="tabs__tools"><a href="/palestras/${course.slug}" class="tabs__ico" data-tip="Ver página" aria-label="Ver página (abre em nova aba)" target="_blank" rel="noopener">${EYE}</a></span></nav>`;
  const t = dl ? [['dados', 'Dados do produto', `/admin/cursos/${course.id}`], ['arquivos', 'Arquivos', `/admin/cursos/${course.id}/arquivos`], ['matriculas', 'Compradores', `/admin/cursos/${course.id}/matriculas`]] : [['dados', 'Dados do curso', `/admin/cursos/${course.id}`], ['conteudo', 'Módulos e aulas', `/admin/cursos/${course.id}/conteudo`], ['avaliacoes', 'Avaliações e certificado', `/admin/cursos/${course.id}/avaliacoes`], ['atividades', 'Atividades', `/admin/cursos/${course.id}/atividades`], ['matriculas', 'Matrículas', `/admin/cursos/${course.id}/matriculas`]];
  return html`<nav class="tabs" aria-label="Seções do curso">${t.map(([k, label, href]) => html`<a href="${href}" class="${k === active ? 'is-active' : ''}"${k === active ? raw(' aria-current="page"') : ''}>${label}${k === 'atividades' && course.act_pending > 0 ? html` <span class="pill pill--warn">${course.act_pending}</span>` : ''}</a>`)}
    <span class="tabs__tools"><a href="/cursos/${course.slug}" class="tabs__ico" data-tip="Ver página" aria-label="Ver página (abre em nova aba)" target="_blank" rel="noopener">${EYE}</a><a href="/curso/${course.slug}" class="tabs__ico" data-tip="Ver como aluno" aria-label="Ver como aluno (abre em nova aba)" target="_blank" rel="noopener">${CAP}</a></span></nav>`;
}

// Onde guardar o arquivo: banco (até 20 MB) ou volume do Railway (até 350 MB).
const storageField = (id) => {
  const vol = files.volumeOn();
  return html`<div class="field"><label for="${id}">Onde guardar</label>
    <select id="${id}" name="armazenamento" data-storage><option value="">Automático (recomendado)</option><option value="db">Banco de dados (até 20 MB)</option><option value="volume"${vol ? '' : raw(' disabled')}>Volume do Railway (até 350 MB)${vol ? '' : ' — indisponível neste ambiente'}</option></select>
    <div class="field__msg" data-storage-msg>Arquivos pequenos (até uns 5 MB) ficam bem no banco. Áudios, zips e arquivos grandes vão para o volume.</div></div>`;
};

function escolherTipo(ctx) {
  const card = (href, ico, name, text) => html`<a class="card typecard" href="${href}">${icon(ico, 28)}<h2 class="t-card">${name}</h2><p class="muted">${text}</p><span class="btn btn--outline btn--sm">Escolher</span></a>`;
  const content = html`<a class="back" href="/admin/cursos">← Cursos e produtos</a>
    ${titleRow('O que você vai cadastrar?', 'Cada tipo tem o seu próprio cadastro. Venda, cupom, reembolso e relatórios funcionam igual para os dois.')}
    <div class="typegrid">
      ${card('/admin/cursos/novo?tipo=curso', 'book', 'Curso', 'Módulos, aulas em vídeo, apostilas, quiz, prova final, fórum e certificado.')}
      ${card('/admin/cursos/novo?tipo=arquivos', 'file', 'Produto digital', 'E-book, ferramenta de trabalho, áudio de meditação ou pacote para baixar. Sem aulas, prova nem certificado.')}
      ${card('/admin/cursos/novo?tipo=palestra', 'users', 'Evento e palestra', 'EvoLumen Corporate: palestra para empresas, vendida por link próprio (fora da vitrine), online ou presencial.')}
    </div>`;
  return shell(ctx, 'Novo cadastro', content);
}

// Aviso de novidade: campainha por padrão; e-mail só se o administrador marcar. A chave única impede envio duplo (duplo clique).
function avisoCard(ctx, course, { buyers, to }) {
  const dl = course.product_type === 'download';
  const token = require('crypto').randomBytes(8).toString('hex');
  return html`<section class="card"><h2 class="t-card">Avisar ${dl ? 'compradores' : 'alunos'} sobre uma novidade</h2>
    <p class="muted">Acrescentou algo novo ${dl ? 'ao produto' : 'ao curso'}? Avise quem tem acesso agora (${buyers} ${buyers === 1 ? 'pessoa' : 'pessoas'}). O aviso aparece na campainha; o e-mail só sai se você marcar.</p>
    <form method="post" action="/admin/cursos/${course.id}/avisar" class="form" data-confirm="Enviar este aviso a quem tem acesso?">${csrfInput(ctx.csrf)}
      <input type="hidden" name="token" value="${token}"><input type="hidden" name="to" value="${to}">
      <div class="field"><label for="news">O que há de novo?</label><input id="news" name="message" maxlength="200" required placeholder="${dl ? 'Ex.: Nova versão do e-book com o capítulo 7.' : 'Ex.: Novo material de apoio na aula 3.'}"><div class="field__msg">Uma frase curta. É o que aparece na campainha.</div></div>
      <div class="field"><label class="chk"><input type="checkbox" name="email" value="1"> Enviar também por e-mail</label></div>
      <div class="row"><button class="btn btn--outline" type="submit"${buyers ? '' : raw(' disabled')}>Enviar aviso</button></div></form></section>`;
}

function produtoArquivos(ctx, { course, items, buyers }) {
  const content = html`<a class="back" href="/admin/cursos">← Cursos e produtos</a>
  ${titleRow(course.title, 'Os arquivos que o comprador baixa depois do pagamento aprovado.')}
  ${tabs(course, 'arquivos')}
  <section class="card"><h2 class="t-card">Arquivos do produto</h2>
    ${items.length ? html`<ul class="dl">${items.map((f) => html`<li>${icon('file', 20)}<div><b>${f.label}</b><span class="muted small">${f.filename} · ${files.humanSize(f.size_bytes)} · ${f.storage === 'volume' ? 'volume' : 'banco de dados'}</span></div>
      <a class="btn btn--ghost btn--sm" href="/arquivos/${f.file_id}">Baixar</a>
      <form method="post" action="/admin/arquivos/${f.file_id}/excluir" class="inline" data-confirm="Remover este arquivo do produto? Quem já comprou deixa de ver.">${csrfInput(ctx.csrf)}<button class="btn btn--ghost btn--sm" type="submit">Remover</button></form></li>`)}</ul>`
      : html`<p class="muted">Nenhum arquivo ainda. Envie o primeiro abaixo.</p>`}
    <h3 class="t-sub">Enviar arquivo</h3>
    <form method="post" action="/admin/cursos/${course.id}/arquivos" enctype="multipart/form-data" class="form form--grid">${csrfInput(ctx.csrf)}
      ${field({ id: 'label', name: 'label', label: 'Nome para o comprador', placeholder: 'Ex.: E-book completo (PDF)' })}
      <div class="field"><label for="arquivo">Arquivo (PDF, EPUB, ZIP, MP3, M4A, WAV, MP4, DOCX, XLSX, PPTX, PNG ou JPG)</label><input id="arquivo" type="file" name="arquivo" data-suggest-storage required></div>
      ${storageField('armazenamento')}
      <div class="span2 row"><button class="btn btn--primary" type="submit">Enviar arquivo</button></div></form>
  </section>
  ${avisoCard(ctx, course, { buyers, to: 'arquivos' })}`;
  return shell(ctx, 'Arquivos do produto', content);
}

function cursosList(ctx, { courses }) {
  const content = html`${titleRow('Cursos e produtos', 'Tudo o que você cadastra aqui aparece na vitrine da página inicial, quando publicado.')}
  <div class="row row--top"><a class="btn btn--primary" href="/admin/cursos/novo">Novo cadastro</a></div>
  ${courses.length ? html`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nome</th><th>Tipo</th><th>Status</th><th>Alunos</th><th>Valor</th><th></th></tr></thead><tbody>
    ${courses.map((c) => html`<tr><td data-l="Curso"><b>${c.title}</b><br><span class="muted small">${c.product_type === 'event' ? html`/palestras/${c.slug} · ${c.sold} ${c.sold === 1 ? 'venda' : 'vendas'}` : html`/cursos/${c.slug} · ${c.product_type === 'download' ? html`${c.n_files} ${c.n_files === 1 ? 'arquivo' : 'arquivos'}` : html`${c.modules} ${c.modules === 1 ? 'módulo' : 'módulos'}, ${c.lessons} ${c.lessons === 1 ? 'aula' : 'aulas'}`}`}</span></td>
      <td data-l="Tipo"><span class="pill${c.product_type === 'download' ? ' pill--draft' : ''}">${c.product_type === 'download' ? 'Produto digital' : c.product_type === 'event' ? 'Palestra' : 'Curso'}</span></td>
      <td data-l="Status">${c.visible ? html`<span class="pill pill--ok">Publicado</span>` : (c.status === 'published' ? html`<span class="pill">Agendado ${fmtDate(c.published_at)}</span>` : html`<span class="pill pill--draft">Rascunho</span>`)}</td>
      <td data-l="Alunos">${c.students}</td><td data-l="Valor">${C.brl(c.price_cents)}</td>
      <td class="tbl__act"><a class="btn btn--outline btn--sm" href="/admin/cursos/${c.id}">Editar</a> <a class="btn btn--ghost btn--sm" href="/admin/cursos/${c.id}/duplicar">Duplicar</a></td></tr>`)}</tbody></table></div>`
    : html`<section class="card empty">${lumen('pensa', 96)}<div><h2 class="t-card">Nada cadastrado ainda</h2><p class="muted">Crie o primeiro curso ou produto para ele aparecer aqui.</p></div></section>`}`;
  return shell(ctx, 'Cursos e produtos', content);
}

const sel = (name, value, opts) => html`<select id="${name}" name="${name}">${opts.map(([v, l]) => html`<option value="${v}"${String(value) === String(v) ? raw(' selected') : ''}>${l}</option>`)}</select>`;
const area = (id, label, value, { rows = 4, note = '', error = '', placeholder = '', name = id } = {}) => html`<div class="field${error ? ' field--err' : ''}"><label for="${id}">${label}</label>
  <textarea id="${id}" name="${name}" rows="${rows}" placeholder="${placeholder}">${value || ''}</textarea>${error ? html`<div class="field__msg field__msg--err">${error}</div>` : (note ? html`<div class="field__msg">${note}</div>` : '')}</div>`;

// Descrição completa com editor visual (o mesmo dos Textos legais): título, subtítulo, parágrafos, negrito, listas e link.
function descEditor(v, error = '') {
  const btn = (cmd, label, title, extra = '') => html`<button type="button" class="editor__btn${extra}" data-cmd="${cmd}" title="${title}" aria-label="${title}">${label}</button>`;
  const start = sanitizeHtml(v.description_html || C.plainToHtml(v.description));
  return html`<div class="field${error ? ' field--err' : ''}"><label id="ed-desc">Descrição completa</label>
    <div class="editor editor--desc" data-editor>
      <div class="editor__bar" role="toolbar" aria-label="Formatação da descrição">
        ${btn('formatBlock:h2', 'Título', 'Título')}${btn('formatBlock:h3', 'Subtítulo', 'Subtítulo')}${btn('formatBlock:p', 'Parágrafo', 'Parágrafo normal')}
        <span class="editor__sep"></span>
        ${btn('bold', 'N', 'Negrito', ' editor__btn--b')}${btn('italic', 'I', 'Itálico', ' editor__btn--i')}
        <span class="editor__sep"></span>
        ${btn('insertUnorderedList', '• Lista', 'Lista com marcadores')}${btn('insertOrderedList', '1. Lista', 'Lista numerada')}
        <span class="editor__sep"></span>
        ${btn('link', 'Link', 'Inserir link')}${btn('unlink', 'Tirar link', 'Remover link')}${btn('removeFormat', 'Limpar', 'Limpar formatação')}
        <span class="editor__sep"></span>
        ${btn('undo', 'Desfazer', 'Desfazer')}${btn('redo', 'Refazer', 'Refazer')}
      </div>
      <div class="editor__area desc" contenteditable="true" role="textbox" aria-multiline="true" aria-labelledby="ed-desc" aria-describedby="desc-msg"${error ? raw(' aria-invalid="true"') : ''} spellcheck="true">${raw(start)}</div>
      <input type="hidden" name="description_html" value=""><input type="hidden" name="desc_js" value="">
    </div>
    <noscript><p class="muted small">Sem JavaScript não há editor: a descrição atual fica como está.</p></noscript>
    ${error ? html`<div class="field__msg field__msg--err" id="desc-msg" role="alert">${error}</div>` : html`<div class="field__msg" id="desc-msg">Para quem é, qual a transformação e como funciona. Use os botões para título, subtítulo, listas e negrito. O que você escrever aqui aparece na página do produto do mesmo jeito. A formatação colada do Word é limpa sozinha.</div>`}</div>`;
}

// O que a duplicação leva e o que não leva (fica claro antes de salvar).
function copyCard(c, filesOn = true) {
  const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
  const dl = c.type === 'download';
  return html`<section class="card"><h2 class="t-card">O que esta cópia leva</h2>
    <ul class="tick">
      <li>${icon('check', 18)}<span>Todos os dados do cadastro (descrição, preço, regras de acesso, textos e perguntas frequentes)${c.hasCover ? ' e a capa' : ''}.</span></li>
      ${dl ? '' : html`<li>${icon('check', 18)}<span>${n(c.modules, 'módulo', 'módulos')} e ${n(c.lessons, 'aula', 'aulas')}, com vídeos e textos.</span></li>`}
    </ul>
    <label class="check"><input type="checkbox" name="copy_files" value="1"${filesOn === false ? '' : raw(' checked')}><span>${dl ? html`Copiar também os ${n(c.nFiles, 'arquivo', 'arquivos')} do produto` : html`Copiar também os ${n(c.attachments, 'anexo', 'anexos')} das aulas`}<small>Cada arquivo é copiado de verdade, então ocupa espaço de novo (arquivos no volume contam em dobro).</small></span></label>
    <p class="muted small">Não leva: vendas, matrículas, avaliações, cupons, contadores de download${dl ? '' : ', provas e certificados'}. A cópia nasce como rascunho. Preencha o endereço (slug), que precisa ser único.</p></section>`;
}

// Palestra (EvoLumen Corporate): cadastro próprio, com dois valores e o link de venda.
const isNew0 = (ctx, course) => !course;
function eventoForm(ctx, { course, values, errors = {} }) {
  const isNew = !course;
  const v = values || course || { max_installments: 12, sort_order: 100, learn_items: [], able_items: [], faq: [] };
  const toLines = (x) => (Array.isArray(x) ? x.join('\n') : (x || ''));
  const raw_ = ctx.raw || {};
  const money = (cents, r) => (r !== undefined ? r : C.brlInput(cents));
  const faq = v.faq || [];
  const published = v.publish !== undefined ? v.publish : v.status === 'published';
  const pubDate = raw_.published_at !== undefined ? raw_.published_at : (v.published_at ? isoDate(v.published_at) : '');
  const link = course ? `${ctx.cfg.baseUrl}/palestras/${course.slug}` : '';
  const content = html`<a class="back" href="/admin/cursos">← Cursos e produtos</a>
  ${titleRow(isNew ? 'Nova palestra' : v.title, isNew ? 'EvoLumen Corporate. Não aparece na vitrine: é vendida pelo link.' : '')}
  ${isNew ? '' : tabs(course, 'dados')}
  ${!isNew ? html`<section class="card"><h2 class="t-card">Link de venda</h2><p class="muted small">Envie este link ao RH. A palestra só abre para compra depois de publicada.</p>
    <div class="row"><textarea id="evlink" rows="1" readonly aria-label="Link de venda da palestra">${link}</textarea><button type="button" class="btn btn--outline btn--sm" data-copy="evlink">Copiar link</button></div></section>` : ''}
  ${errors.general ? html`<div class="alert alert--error" role="alert">${errors.general}</div>` : (Object.keys(errors).length ? html`<div class="alert alert--error" role="alert">Confira os campos destacados.</div>` : '')}
  <form method="post" action="${isNew ? '/admin/cursos' : '/admin/cursos/' + course.id}" class="form" novalidate>
    ${csrfInput(ctx.csrf)}${isNew ? html`<input type="hidden" name="product_type" value="event">` : ''}
    <section class="card"><h2 class="t-card">Dados da palestra</h2><div class="form form--grid">
      <div class="span2">${field({ id: 'title', label: 'Nome da palestra', value: v.title || '', error: errors.title, required: true })}</div>
      ${field({ id: 'slug', label: 'Endereço (slug)', value: v.slug || '', error: errors.slug, note: 'Vira /palestras/<slug>. Se deixar vazio, é criado pelo nome. Evite mudar depois de enviar o link.' })}
      ${field({ id: 'workload_hours', label: 'Duração (horas)', value: v.workload_hours || '', inputmode: 'numeric', error: errors.workload_hours })}
      <div class="span2">${field({ id: 'summary', label: 'Resumo (aparece abaixo do título)', value: v.summary || '', note: 'Até 240 letras.' })}</div>
      <div class="span2">${descEditor(v, errors.description)}</div>
      <div class="span2">${area('target_audience', 'Para quem é', v.target_audience, { rows: 3 })}</div>
    </div></section>
    <section class="card"><h2 class="t-card">Conteúdo da página</h2><div class="form">
      ${area('learn_items', 'O que a equipe leva (um item por linha)', toLines(v.learn_items), { rows: 5 })}
      ${area('able_items', 'Resultados esperados (um item por linha)', toLines(v.able_items), { rows: 4 })}
      <h3 class="t-sub">Perguntas frequentes (até 5)</h3>
      ${[1, 2, 3, 4, 5].map((i) => html`<div class="form form--grid">${field({ id: `faq_q${i}`, label: `Pergunta ${i}`, value: raw_[`faq_q${i}`] !== undefined ? raw_[`faq_q${i}`] : (faq[i - 1] ? faq[i - 1].q : ''), error: errors[`faq${i}`] })}
        ${field({ id: `faq_a${i}`, label: `Resposta ${i}`, value: raw_[`faq_a${i}`] !== undefined ? raw_[`faq_a${i}`] : (faq[i - 1] ? faq[i - 1].a : '') })}</div>`)}
    </div></section>
    <section class="card"><h2 class="t-card">Valores e pagamento</h2><div class="form form--grid">
      ${field({ id: 'price', label: 'Valor online (R$)', value: money(v.price_cents, raw_.price), error: errors.price, inputmode: 'decimal', required: true })}
      ${field({ id: 'price_presencial', label: 'Valor presencial (R$)', value: money(v.price_presencial_cents, raw_.price_presencial), error: errors.price_presencial, inputmode: 'decimal', note: 'Vazio = só online. O comprador escolhe a modalidade.' })}
      ${field({ id: 'max_installments', label: 'Parcelamento máximo no cartão', value: v.max_installments, inputmode: 'numeric', error: errors.max_installments })}
    </div><p class="muted small">Sem promoção, cupom ou afiliado. Na palestra presencial, a página, o checkout e os e-mails avisam sobre deslocamento, hospedagem e alimentação do profissional. Pagamento único. Reembolso manual: você cancela no pedido, em Vendas.</p></section>
    <section class="card"><h2 class="t-card">Publicação</h2><div class="form form--grid">
      ${field({ id: 'published_at', label: 'Data de publicação', type: 'date', value: pubDate, error: errors.published_at, note: 'Vazio = hoje. Data futura agenda a abertura do link.' })}
      ${errors.publish ? html`<div class="alert alert--error" role="alert">${errors.publish}</div>` : ''}
      <label class="check"><input type="checkbox" name="publish" value="1"${published ? raw(' checked') : ''}><span>Publicada (link aberto para compra)<br><small class="muted">Rascunho não abre para o público.</small></span></label>
    </div></section>
    <div class="row"><button class="btn btn--primary btn--lg" type="submit">${isNew ? 'Criar palestra' : 'Salvar palestra'}</button></div>
  </form>
  ${isNew ? '' : html`
  <section class="card"><h2 class="t-card">Imagem de capa</h2>
    <div class="coverbox">${course.cover_file_id ? html`<img src="/capas/${course.cover_file_id}" alt="Capa atual da palestra" class="cover">` : html`<p class="muted">Sem capa. A página mostra um fundo escuro com a marca.</p>`}</div>
    <form method="post" action="/admin/cursos/${course.id}/capa" enctype="multipart/form-data" class="form">${csrfInput(ctx.csrf)}
      <div class="field"><label for="capa">Enviar nova capa (PNG, JPG ou WEBP, até 3 MB)</label><input id="capa" type="file" name="arquivo" accept=".png,.jpg,.jpeg,.webp" required></div>
      <div class="row"><button class="btn btn--outline" type="submit">Enviar capa</button></div></form>
    ${course.cover_file_id ? html`<form method="post" action="/admin/cursos/${course.id}/capa/remover" class="inline">${csrfInput(ctx.csrf)}<button class="btn btn--ghost btn--sm" type="submit">Remover capa</button></form>` : ''}
  </section>
  <section class="card danger"><h2 class="t-card">Excluir palestra</h2>
    <p class="muted">Só é possível excluir uma palestra sem pedidos. Com pedidos, deixe como rascunho para o link parar de vender.</p>
    <form method="post" action="/admin/cursos/${course.id}/excluir" data-confirm="Excluir esta palestra? Não dá para desfazer.">${csrfInput(ctx.csrf)}<button class="btn btn--ghost btn--sm" type="submit">Excluir palestra</button></form></section>`}`;
  return shell(ctx, isNew ? 'Nova palestra' : 'Editar palestra', content);
}

function cursoForm(ctx, { course, values, errors = {} }) {
  if (isNew0(ctx, course) ? ctx.tipo === 'event' : C.typeOf(course) === 'event') return eventoForm(ctx, { course, values, errors });
  const isNew = !course;
  const dl = isNew ? ctx.tipo === 'download' : C.typeOf(course) === 'download';
  const noun = dl ? 'produto' : 'curso';
  const v = values || course || { level: 'iniciante', access_type: 'lifetime', max_installments: 12, sort_order: 100, expiry_notice_days: '30,7,1', learn_items: [], able_items: [], faq: [] };
  const toLines = (x) => (Array.isArray(x) ? x.join('\n') : (x || ''));
  const money = (cents, raw_) => (raw_ !== undefined ? raw_ : C.brlInput(cents));
  const raw_ = ctx.raw || {};
  const faq = v.faq || [];
  const published = v.publish !== undefined ? v.publish : v.status === 'published';
  const pubDate = raw_.published_at !== undefined ? raw_.published_at : (v.published_at ? isoDate(v.published_at) : '');
  const content = html`<a class="back" href="/admin/cursos">← Cursos e produtos</a>
  ${titleRow(isNew ? (ctx.copy ? (dl ? 'Duplicar produto digital' : 'Duplicar curso') : dl ? 'Novo produto digital' : 'Novo curso') : v.title, isNew ? (ctx.copy ? 'Revise os dados. Nada é criado até você salvar.' : 'Preencha o essencial agora. O resto você ajusta depois.') : '')}
  ${isNew ? '' : tabs(course, 'dados')}
  ${errors.general ? html`<div class="alert alert--error" role="alert">${errors.general}</div>` : (Object.keys(errors).length ? html`<div class="alert alert--error" role="alert">Confira os campos destacados.</div>` : '')}
  <form method="post" action="${isNew ? '/admin/cursos' : '/admin/cursos/' + course.id}" class="form" novalidate>
    ${csrfInput(ctx.csrf)}${isNew ? html`<input type="hidden" name="product_type" value="${dl ? 'download' : 'course'}">` : ''}${ctx.copy ? html`<input type="hidden" name="copy_from" value="${ctx.copy.id}">` : ''}
    ${ctx.copy ? copyCard(ctx.copy, ctx.copyFiles) : ''}
    <section class="card"><h2 class="t-card">Dados do ${noun}</h2><div class="form form--grid">
      <div class="span2">${field({ id: 'title', label: `Nome do ${noun}`, value: v.title || '', error: errors.title, required: true })}</div>
      ${field({ id: 'slug', label: 'Endereço (slug)', value: v.slug || '', error: errors.slug, note: 'Vira /cursos/<slug>. Se deixar vazio, é criado pelo nome. Evite mudar depois de publicar.' })}
      ${dl ? field({ id: 'category', label: 'Etiqueta', value: v.category || '', note: 'Ex.: E-book, Ferramenta, Áudio guiado. Aparece na vitrine.' }) : field({ id: 'category', label: 'Categoria', value: v.category || '', note: 'Ex.: Autoconhecimento, Hipnose.' })}
      <div class="span2">${field({ id: 'summary', label: 'Resumo (aparece na vitrine)', value: v.summary || '', note: 'Até 240 letras.' })}</div>
      <div class="span2">${descEditor(v, errors.description)}</div>
      ${dl ? '' : html`<div class="span2">${area('target_audience', 'Público-alvo', v.target_audience, { rows: 2 })}</div>
      <div class="span2">${area('prerequisites', 'Pré-requisitos', v.prerequisites, { rows: 2, note: 'Se não houver, escreva "Nenhum pré-requisito".' })}</div>
      <div class="field"><label for="level">Nível</label>${sel('level', v.level, Object.entries(C.LEVELS))}</div>
      ${field({ id: 'workload_hours', label: 'Carga horária (horas)', value: v.workload_hours || '', inputmode: 'numeric', error: errors.workload_hours })}`}
      ${field({ id: 'intro_video', label: 'Vídeo de apresentação (link do YouTube)', value: raw_.intro_video !== undefined ? raw_.intro_video : (v.intro_youtube_id ? 'https://youtu.be/' + v.intro_youtube_id : ''), error: errors.intro_video, note: 'Opcional. Se vazio, a página usa a imagem de capa.' })}
    </div></section>
    <section class="card"><h2 class="t-card">Conteúdo da página do ${noun}</h2><div class="form">
      ${area('learn_items', dl ? 'O que o comprador recebe (um item por linha)' : 'O que o aluno vai aprender (um item por linha)', toLines(v.learn_items), { rows: 5 })}
      ${dl ? '' : area('able_items', 'Ao concluir, o aluno estará apto a... (um item por linha)', toLines(v.able_items), { rows: 4 })}
      <h3 class="t-sub">Perguntas frequentes (até 5)</h3>
      ${[1, 2, 3, 4, 5].map((i) => html`<div class="form form--grid">${field({ id: `faq_q${i}`, label: `Pergunta ${i}`, value: raw_[`faq_q${i}`] !== undefined ? raw_[`faq_q${i}`] : (faq[i - 1] ? faq[i - 1].q : ''), error: errors[`faq${i}`] })}
        ${field({ id: `faq_a${i}`, label: `Resposta ${i}`, value: raw_[`faq_a${i}`] !== undefined ? raw_[`faq_a${i}`] : (faq[i - 1] ? faq[i - 1].a : '') })}</div>`)}
    </div></section>
    <section class="card"><h2 class="t-card">Preço, pagamento e acesso</h2><div class="form form--grid">
      ${field({ id: 'price', label: 'Valor (R$)', value: money(v.price_cents, raw_.price), error: errors.price, inputmode: 'decimal', required: true })}
      ${field({ id: 'max_installments', label: 'Parcelamento máximo no cartão', value: v.max_installments, inputmode: 'numeric', error: errors.max_installments })}
      ${field({ id: 'promo_price', label: 'Preço promocional (R$), opcional', value: money(v.promo_price_cents, raw_.promo_price), error: errors.promo_price, inputmode: 'decimal' })}
      ${field({ id: 'promo_until', label: 'Promoção válida até', type: 'date', value: raw_.promo_until !== undefined ? raw_.promo_until : (v.promo_until ? String(v.promo_until).slice(0, 10) : ''), error: errors.promo_until })}
      <div class="field"><label for="access_type">Modalidade de acesso</label>${sel('access_type', v.access_type, [['lifetime', 'Vitalício'], ['months', 'Por prazo']])}</div>
      ${field({ id: 'access_months', label: 'Prazo de acesso (meses)', value: v.access_months || '', inputmode: 'numeric', error: errors.access_months, note: 'Só para acesso por prazo. 12 = 1 ano.' })}
      ${field({ id: 'expiry_notice_days', label: 'Avisar o aluno antes de vencer (dias)', value: v.expiry_notice_days, error: errors.expiry_notice_days, note: 'Padrão aprovado: 30, 7, 1.' })}
      ${field({ id: 'renewal_price', label: 'Valor da renovação (R$)', value: money(v.renewal_price_cents, raw_.renewal_price), error: errors.renewal_price, inputmode: 'decimal', note: 'Só para acesso por prazo.' })}
    </div><p class="muted small">Pagamento único, sem mensalidade. No acesso por prazo, o aluno renova comprando de novo. A compra online abre na Fase 4.</p></section>
    <section class="card"><h2 class="t-card">Publicação</h2><div class="form form--grid">
      ${field({ id: 'sort_order', label: 'Ordem na vitrine', value: v.sort_order, inputmode: 'numeric', error: errors.sort_order, note: '1 aparece primeiro.' })}
      ${field({ id: 'published_at', label: 'Data de publicação', type: 'date', value: pubDate, error: errors.published_at, note: 'Vazio = hoje. Data futura agenda o lançamento.' })}
      <label class="check"><input type="checkbox" name="featured" value="1"${v.featured ? raw(' checked') : ''}><span>Destacar na vitrine</span></label>
      ${errors.publish ? html`<div class="alert alert--error" role="alert">${errors.publish}</div>` : ''}
      <label class="check"><input type="checkbox" name="publish" value="1"${published ? raw(' checked') : ''}><span>Publicado na vitrine<br><small class="muted">Rascunhos não aparecem para o público.</small></span></label>
    </div></section>
    <div class="row"><button class="btn btn--primary btn--lg" type="submit">${isNew ? (dl ? 'Criar produto' : 'Criar curso') : (dl ? 'Salvar produto' : 'Salvar curso')}</button></div>
  </form>
  ${isNew ? '' : html`
  <section class="card"><h2 class="t-card">Imagem de capa</h2>
    <div class="coverbox">${course.cover_file_id ? html`<img src="/capas/${course.cover_file_id}" alt="Capa atual do curso" class="cover">` : html`<p class="muted">Sem capa. A vitrine mostra a Lumen no lugar.</p>`}</div>
    <form method="post" action="/admin/cursos/${course.id}/capa" enctype="multipart/form-data" class="form">${csrfInput(ctx.csrf)}
      <div class="field"><label for="capa">Enviar nova capa (PNG, JPG ou WEBP, até 3 MB)</label><input id="capa" type="file" name="arquivo" accept=".png,.jpg,.jpeg,.webp" required></div>
      <div class="row"><button class="btn btn--outline" type="submit">Enviar capa</button></div></form>
    ${course.cover_file_id ? html`<form method="post" action="/admin/cursos/${course.id}/capa/remover" class="inline">${csrfInput(ctx.csrf)}<button class="btn btn--ghost btn--sm" type="submit">Remover capa</button></form>` : ''}
  </section>
  <section class="card danger"><h2 class="t-card">Excluir ${noun}</h2>
    <p class="muted">Só é possível excluir um ${noun} sem ${dl ? 'compradores' : 'alunos matriculados'} e sem cupons ligados a ele. Nesses casos, tire-o da vitrine deixando-o como rascunho.</p>
    <form method="post" action="/admin/cursos/${course.id}/excluir" data-confirm="${dl ? 'Excluir este produto e os arquivos dele? Não dá para desfazer.' : 'Excluir este curso, com módulos, aulas e arquivos? Não dá para desfazer.'}">${csrfInput(ctx.csrf)}<button class="btn btn--ghost btn--sm" type="submit">Excluir ${noun}</button></form></section>`}`;
  return shell(ctx, isNew ? (dl ? 'Novo produto' : 'Novo curso') : (dl ? 'Editar produto' : 'Editar curso'), content);
}

function conteudo(ctx, { course, cur, errors = {} }) {
  const move = (base, id) => html`<span class="mv"><form method="post" action="${base}/${id}/mover" class="inline">${csrfInput(ctx.csrf)}<input type="hidden" name="dir" value="up"><button class="icon-btn icon-btn--sm" aria-label="Subir" title="Subir">↑</button></form><form method="post" action="${base}/${id}/mover" class="inline">${csrfInput(ctx.csrf)}<input type="hidden" name="dir" value="down"><button class="icon-btn icon-btn--sm" aria-label="Descer" title="Descer">↓</button></form></span>`;
  const lessonForm = (l) => html`<details class="lcard"><summary><span class="lcard__t">${l.title}${l.active ? '' : html` <span class="pill pill--draft">Inativa</span>`}</span><span class="muted small">${l.is_bonus ? 'bônus · ' : ''}${l.is_activity ? 'atividade · ' : ''}${l.instagram_url ? 'Instagram' : l.has_video || l.youtube_id ? 'vídeo' : 'sem vídeo'} · ${l.files.length} ${l.files.length === 1 ? 'arquivo' : 'arquivos'}</span></summary>
    <div class="lcard__body">
      <form method="post" action="/admin/aulas/${l.id}" class="form form--grid">${csrfInput(ctx.csrf)}
        <div class="span2">${field({ id: `lt${l.id}`, name: 'title', label: 'Título da aula', value: l.title, required: true })}</div>
        ${field({ id: `ly${l.id}`, name: 'video', label: 'Vídeo (link do YouTube não listado)', value: l.youtube_id ? 'https://youtu.be/' + l.youtube_id : '', placeholder: 'https://youtu.be/...' })}
        <div class="span2">${area(`lig${l.id}`, 'Vídeo do Instagram (link ou código de incorporação)', l.instagram_url || '', { rows: 2, name: 'instagram', placeholder: 'Cole o link do reel/post ou o código de incorporação do Instagram. Use no lugar do YouTube, nunca os dois.' })}
          <p class="muted small">O sistema guarda só o endereço da publicação (o código colado não é guardado). Só funciona com publicações públicas.</p></div>
        <div class="span2"><label class="check"><input type="checkbox" name="is_bonus" value="1"${l.is_bonus ? raw(' checked') : ''}><span>Aula bônus<br><small class="muted">Aparece no curso, mas não conta no percentual nem no certificado.</small></span></label></div>
        <div class="span2"><label class="check"><input type="checkbox" name="is_activity" value="1"${l.is_activity ? raw(' checked') : ''}><span>Atividade complementar<br><small class="muted">O aluno envia de 1 a 5 links e só o professor conclui a aula, aprovando ou dispensando. Até lá, as aulas seguintes, a prova final e o certificado ficam bloqueados. Não combina com aula bônus nem com quiz no mesmo módulo.</small></span></label>
          ${l.is_activity ? '' : html`<p class="muted small">Ao marcar, alunos que já passaram desta aula ficam bloqueados nas aulas seguintes até a atividade ser aprovada ou dispensada.</p>`}</div>
        ${field({ id: `ld${l.id}`, name: 'duration_min', label: 'Duração (minutos)', value: l.duration_min || '', inputmode: 'numeric' })}
        <div class="span2">${area(`ldesc${l.id}`, 'Sobre a aula', l.description, { rows: 3, name: 'description' })}</div>
        <div class="span2 row"><button class="btn btn--primary btn--sm" type="submit">Salvar aula</button></div></form>
      <h4 class="t-sub">Apostilas e arquivos</h4>
      ${l.files.length ? html`<ul class="dl">${l.files.map((f) => html`<li>${icon('file', 20)}<div><b>${f.label}</b><span class="muted small">${f.filename} · ${files.humanSize(f.size_bytes)}</span></div>
        <a class="btn btn--ghost btn--sm" href="/arquivos/${f.file_id}">Baixar</a>
        <form method="post" action="/admin/arquivos/${f.file_id}/excluir" class="inline" data-confirm="Remover este arquivo da aula?">${csrfInput(ctx.csrf)}<button class="btn btn--ghost btn--sm" type="submit">Remover</button></form></li>`)}</ul>` : html`<p class="muted small">Nenhum arquivo nesta aula.</p>`}
      <form method="post" action="/admin/aulas/${l.id}/arquivos" enctype="multipart/form-data" class="form form--grid">${csrfInput(ctx.csrf)}
        ${field({ id: `fl${l.id}`, name: 'label', label: 'Nome para o aluno', placeholder: 'Ex.: Apostila do módulo 1' })}
        <div class="field"><label for="fa${l.id}">Arquivo (PDF, DOC, DOCX, XLS ou XLSX)</label><input id="fa${l.id}" type="file" name="arquivo" accept=".pdf,.doc,.docx,.xls,.xlsx" data-suggest-storage required></div>
        ${storageField(`st${l.id}`)}
        <div class="span2 row"><button class="btn btn--outline btn--sm" type="submit">Enviar arquivo</button></div></form>
      <div class="row">
        <form method="post" action="/admin/aulas/${l.id}/${l.active ? 'inativar' : 'reativar'}" class="inline"${l.active ? raw(' data-confirm="Inativar esta aula? Os alunos deixam de vê-la, mas o histórico fica guardado."') : ''}>${csrfInput(ctx.csrf)}<button class="btn btn--ghost btn--sm" type="submit">${l.active ? 'Inativar aula' : 'Reativar aula'}</button></form>
        ${l.progress_count === 0 ? html`<form method="post" action="/admin/aulas/${l.id}/excluir" class="inline" data-confirm="Excluir esta aula e os arquivos dela?">${csrfInput(ctx.csrf)}<button class="btn btn--ghost btn--sm" type="submit">Excluir aula</button></form>`
          : html`<span class="muted small">Alunos já concluíram esta aula: ela só pode ser inativada.</span>`}
      </div>
    </div></details>`;
  const content = html`<a class="back" href="/admin/cursos">← Cursos</a>${titleRow(course.title, 'Módulos e aulas')}${tabs(course, 'conteudo')}
  ${errors.general ? html`<div class="alert alert--error" role="alert">${errors.general}</div>` : ''}
  ${cur.map((m, i) => html`<section class="card mod"><div class="mod__head"><h2 class="t-card">Módulo ${i + 1}${m.active ? '' : html` <span class="pill pill--draft">Inativo</span>`}</h2>${move('/admin/modulos', m.id)}</div>
    <form method="post" action="/admin/modulos/${m.id}" class="form inline-form">${csrfInput(ctx.csrf)}${field({ id: `mt${m.id}`, name: 'title', label: 'Nome do módulo', value: m.title, required: true })}<button class="btn btn--outline btn--sm" type="submit">Renomear</button></form>
    <div class="lessons">${m.lessons.map((l) => html`<div class="lrow-admin">${move('/admin/aulas', l.id)}${lessonForm(l)}</div>`)}</div>
    <form method="post" action="/admin/modulos/${m.id}/aulas" class="form inline-form">${csrfInput(ctx.csrf)}${field({ id: `na${m.id}`, name: 'title', label: 'Nova aula neste módulo', placeholder: 'Título da aula', required: true })}<button class="btn btn--primary btn--sm" type="submit">Adicionar aula</button></form>
    <div class="row">
      <form method="post" action="/admin/modulos/${m.id}/${m.active ? 'inativar' : 'reativar'}" class="inline"${m.active ? raw(' data-confirm="Inativar este módulo? Os alunos deixam de vê-lo, mas o histórico fica guardado."') : ''}>${csrfInput(ctx.csrf)}<button class="btn btn--ghost btn--sm" type="submit">${m.active ? 'Inativar módulo' : 'Reativar módulo'}</button></form>
      ${m.lessons.every((l) => l.progress_count === 0) ? html`<form method="post" action="/admin/modulos/${m.id}/excluir" class="inline" data-confirm="Excluir este módulo com todas as aulas e arquivos?">${csrfInput(ctx.csrf)}<button class="btn btn--ghost btn--sm" type="submit">Excluir módulo</button></form>`
        : html`<span class="muted small">Alunos já fizeram aulas deste módulo: ele só pode ser inativado.</span>`}
    </div></section>`)}
  <section class="card"><h2 class="t-card">Novo módulo</h2><form method="post" action="/admin/cursos/${course.id}/modulos" class="form inline-form">${csrfInput(ctx.csrf)}${field({ id: 'nm', name: 'title', label: 'Nome do módulo', placeholder: 'Ex.: Primeiros passos', required: true, note: 'Não escreva "Módulo 1": o número é automático.' })}<button class="btn btn--primary" type="submit">Adicionar módulo</button></form></section>`;
  return shell(ctx, 'Módulos e aulas', content);
}

const ORIGIN = { manual: 'Manual', gift: 'Cortesia', purchase: 'Compra' };
// Botões de uma matrícula: cancelar/reativar sempre; excluir só se o aluno não fez nenhuma aula.
function enrollActions(ctx, r, to) {
  return html`${r.status === 'cancelled'
    ? html`<form method="post" action="/admin/matriculas/${r.id}/reativar" class="inline">${csrfInput(ctx.csrf)}<input type="hidden" name="to" value="${to}"><button class="btn btn--ghost btn--sm" type="submit">Reativar</button></form>`
    : html`<form method="post" action="/admin/matriculas/${r.id}/cancelar" class="inline" data-confirm="Cancelar o acesso deste aluno ao curso? O histórico fica guardado.">${csrfInput(ctx.csrf)}<input type="hidden" name="to" value="${to}"><button class="btn btn--ghost btn--sm" type="submit">Cancelar acesso</button></form>`}
    ${r.any_progress === 0 ? html`<form method="post" action="/admin/matriculas/${r.id}/excluir" class="inline" data-confirm="Excluir esta matrícula? Só é possível porque o aluno ainda não fez nenhuma aula.">${csrfInput(ctx.csrf)}<input type="hidden" name="to" value="${to}"><button class="btn btn--ghost btn--sm" type="submit">Excluir</button></form>` : ''}`;
}

function matriculas(ctx, { course, rows, track, created = null, errors = {}, email = '' }) {
  const content = html`<a class="back" href="/admin/cursos">← Cursos</a>${titleRow(course.title, 'Matrículas')}${tabs(course, 'matriculas')}
  ${created ? html`<section class="card card--ok"><h2 class="t-card">${created.newUser ? 'Aluno criado e matriculado' : (created.already ? 'Esta pessoa já tinha acesso' : 'Matrícula criada')}</h2>
    <p>${created.newUser ? html`Conta criada para <b>${created.email}</b>. A senha provisória também foi enviada por e-mail:` : html`<b>${created.email}</b> ${created.already ? 'já tinha acesso vigente a este curso. O prazo nunca diminui, e nenhum e-mail foi enviado.' : 'já tinha conta e agora tem acesso ao curso.'}`}</p>
    ${created.password ? html`<p class="secret">${created.password}</p><p class="muted small">Anote agora: por segurança, ela não aparece de novo. No primeiro acesso o aluno escolhe a própria senha.</p>` : ''}</section>` : ''}
  ${C.typeOf(course) === 'download' ? tviews.compradores(ctx, { rows, actions: enrollActions }) : tviews.lista(ctx, { course, track: { ...track, rows }, actions: enrollActions })}
  ${avisoCard(ctx, course, { buyers: rows.filter((x) => x.status === 'active' && !x.expired).length, to: 'matriculas' })}
  ${C.typeOf(course) === 'download' ? '' : html`<section class="card an-cta"><div><h2 class="t-card">Alunos que não começaram ou pararam?</h2><p class="muted">Mande um lembrete por e-mail e campainha perguntando como ajudar. Você escolhe quem recebe e confirma antes de enviar.</p></div><a class="btn btn--outline btn--sm" href="/admin/cursos/${course.id}/lembretes">Chamar quem não começou</a></section>`}
  <section class="card"><h2 class="t-card">Liberar acesso</h2>
    <p class="muted">Use para testes, cortesias e alunos que pagaram fora da plataforma. Se o e-mail ainda não tem conta, o aluno é criado e recebe a senha provisória por e-mail. A compra online abre na Fase 4.</p>
    <form method="post" action="/admin/cursos/${course.id}/matriculas" class="form form--grid" novalidate>${csrfInput(ctx.csrf)}
      ${field({ id: 'email', label: 'E-mail do aluno', type: 'email', value: email, error: errors.email, required: true })}
      ${field({ id: 'name', label: 'Nome (só se a conta for nova)', error: errors.name, autocomplete: 'off' })}
      ${field({ id: 'until', label: 'Acesso até (opcional)', type: 'date', error: errors.until, note: `Vazio = regra do curso (${C.accessLabel(course).toLowerCase()}).` })}
      <div class="span2 row"><button class="btn btn--primary" type="submit">Liberar acesso</button></div></form></section>`;
  return shell(ctx, 'Matrículas', content);
}

module.exports = { avisoCard, escolherTipo, produtoArquivos, storageField, cursosList, cursoForm, conteudo, matriculas, enrollActions, ORIGIN, tabs, area };
