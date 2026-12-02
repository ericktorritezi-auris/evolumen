'use strict';
// 2.6.0 · Eventos e palestras (EvoLumen Corporate): venda por link, empresa (CNPJ) ou pessoa física (CPF), online ou presencial.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { boot, Browser, adminReady } = require('./helpers');
const V = require('../src/validation');
const E = require('../src/events');
const C = require('../src/courses');
const S = require('../src/sales');
const mailer = require('../src/mailer');

let t; let admin; let EV; let CURSO; let n = 0;
const q = (sql, p) => t.pool.query(sql, p);
const LONG = '<h1>Texto</h1><p>' + 'Este é um parágrafo de teste do documento legal, longo o bastante para ser publicado. '.repeat(4) + '</p>';
function cpf(k) { const d = String(100000000 + k * 7919).slice(0, 9).split('').map(Number); for (let j = 0; j < 2; j++) { const len = 9 + j; const sum = d.slice(0, len).reduce((a, v, i) => a + v * (len + 1 - i), 0); const r = (sum * 10) % 11; d.push(r === 10 ? 0 : r); } return d.join(''); }
function cnpj(base8) { const d = (base8 + '0001').split('').map(Number); for (const len of [12, 13]) { let w = len - 7; let sum = 0; for (let i = 0; i < len; i++) { sum += d[i] * w; w = w === 2 ? 9 : w - 1; } const r = sum % 11; d.push(r < 2 ? 0 : 11 - r); } return d.join(''); }
const company = (over = {}) => ({ kind: 'company', cnpj: cnpj('11222333'), name: 'Empresa Exemplo Ltda', trade_name: 'Exemplo', contact: 'Paula RH', role: 'Gerente de RH', email: `rh${++n}@empresa.com.br`, phone: '11987654321', cep: '01310100', street: 'Av. Paulista, 1000, Bela Vista', city: 'São Paulo', state: 'SP', method: 'pix', modality: 'online', accept: '1', ...over });
const person = (over = {}) => ({ kind: 'person', cpf: cpf(++n), person_name: 'Carlos Pessoa', company: 'Autônomo', email: `pf${n}@exemplo.com`, phone: '11987654321', cep: '01310100', city: 'São Paulo', state: 'SP', method: 'pix', modality: 'online', accept: '1', ...over });
const buy = async (data, slug = 'escuta-ativa') => { const b = new Browser(t.base); const r = await b.post(`/palestras/${slug}/comprar`, data, `/palestras/${slug}/comprar`); return { b, r, pub: r.location ? r.location.replace('/pedido/', '') : null }; };
const sim = (id, result) => admin.post(`/admin/simulador/${id}`, { result }, '/admin/simulador');
const orderBy = async (pub) => (await q('SELECT * FROM orders WHERE public_id=$1', [pub])).rows[0];

before(async () => {
  t = await boot(); admin = await adminReady(t);
  await q("UPDATE legal_documents SET status='published', published_at=now(), body_html=$1 WHERE doc_type IN ('terms','privacy','affiliate')", [LONG]);
  await q("INSERT INTO acceptances (user_id, legal_document_id, doc_type, version, origin) SELECT u.id, d.id, d.doc_type, d.version, 'login' FROM users u, legal_documents d WHERE d.status='published' ON CONFLICT DO NOTHING");
  await admin.post('/admin/cursos', { product_type: 'event', title: 'Escuta ativa nas equipes', slug: 'escuta-ativa', summary: 'Uma palestra para o time inteiro.', description: 'Sobre a palestra.', target_audience: 'Equipes de qualquer área.', learn_items: 'Escuta com presença\nConversas mais claras', able_items: 'Mais atenção ao jeito de se comunicar', price: '3500,00', price_presencial: '5500,00', max_installments: '12', workload_hours: '1', publish: '1' }, '/admin/cursos/novo?tipo=palestra');
  EV = (await q("SELECT * FROM courses WHERE slug='escuta-ativa'")).rows[0];
  await admin.post('/admin/cursos', { title: 'Curso normal', slug: 'curso-normal', summary: 'R', description: 'D', price: '100,00', level: 'iniciante', access_type: 'lifetime', max_installments: '12', sort_order: '1' }, '/admin/cursos/novo?tipo=curso');
  CURSO = (await q("SELECT id FROM courses WHERE slug='curso-normal'")).rows[0].id;
  await q("UPDATE courses SET status='published', published_at=now() - interval '1 day' WHERE slug IN ('escuta-ativa','curso-normal')");
});
after(async () => { await t.close(); });

test('validação de CNPJ e de CPF', () => {
  assert.equal(V.validCnpj('11.222.333/0001-81'), true); assert.equal(V.validCnpj(cnpj('11222333')), true);
  assert.equal(V.validCnpj('11222333000100'), false); assert.equal(V.validCnpj('00000000000000'), false); assert.equal(V.validCnpj('123'), false);
  assert.equal(V.validCpf(cpf(5)), true);
});

test('cadastro: tipo palestra, dois valores, link e fora da vitrine', async () => {
  assert.equal(EV.product_type, 'event'); assert.equal(EV.price_cents, 350000); assert.equal(EV.price_presencial_cents, 550000);
  const form = (await admin.get(`/admin/cursos/${EV.id}`)).text;
  assert.match(form, /Link de venda/); assert.match(form, /\/palestras\/escuta-ativa/); assert.match(form, /Valor presencial/);
  const pick = (await admin.get('/admin/cursos/novo')).text; assert.match(pick, /Evento e palestra/);
  const home = (await new Browser(t.base).get('/')).text; assert.doesNotMatch(home, /Escuta ativa nas equipes/); assert.match(home, /Curso normal/);
  assert.equal((await new Browser(t.base).get('/cursos/escuta-ativa')).status, 404, 'palestra não abre como curso');
  assert.equal((await new Browser(t.base).get('/checkout/escuta-ativa')).status, 404, 'checkout de curso não vale para palestra');
  const lista = (await admin.get('/admin/cursos')).text; assert.match(lista, /Palestra/);
  const slugDup = await admin.post('/admin/cursos', { product_type: 'event', title: 'Outra', slug: 'escuta-ativa', price: '10,00' }, '/admin/cursos/novo?tipo=palestra'); assert.equal(slugDup.status, 422);
  const noPrice = await admin.post('/admin/cursos', { product_type: 'event', title: 'Sem valor', slug: 'sem-valor', price: '' }, '/admin/cursos/novo?tipo=palestra'); assert.equal(noPrice.status, 422);
  assert.equal((await admin.get(`/admin/cursos/${EV.id}/conteudo`)).status, 303);
});

test('página da palestra: tema próprio, dois valores, aviso presencial e CTA', async () => {
  const pg = (await new Browser(t.base).get('/palestras/escuta-ativa')).text;
  assert.match(pg, /theme-corp/); assert.match(pg, /corporate-escuro\.svg/); assert.match(pg, /Adquira sua palestra/);
  assert.match(pg, /R\$\s?3\.500,00/); assert.match(pg, /R\$\s?5\.500,00/); assert.match(pg, /deslocamento, hospedagem e alimentação/);
  assert.match(pg, /Resultados esperados/); assert.match(pg, /Como funciona/); assert.match(pg, /Método EPI/);
  assert.doesNotMatch(pg, /theme-corp/.test(((await new Browser(t.base).get('/')).text)) ? 'x' : /nunca-aparece/);
  const rascunho = await q("UPDATE courses SET status='draft' WHERE id=$1", [EV.id]);
  assert.equal((await new Browser(t.base).get('/palestras/escuta-ativa')).status, 404, 'rascunho não abre ao público');
  assert.match((await admin.get('/palestras/escuta-ativa')).text, /Pré-visualização/);
  await q("UPDATE courses SET status='published' WHERE id=$1", [EV.id]);
  assert.equal((await new Browser(t.base).get('/palestras/nao-existe')).status, 404);
  assert.equal((await new Browser(t.base).get('/palestras/curso-normal')).status, 404, 'curso não abre em /palestras');
});

test('logo da palestra leva à landing da EvoLumen em todas as telas', async () => {
  for (const p of ['/palestras/escuta-ativa', '/palestras/escuta-ativa/comprar']) {
    const h = (await new Browser(t.base).get(p)).text;
    assert.match(h, /<a href="https:\/\/www\.evolumen\.com\.br" class="corp-top__logo"/, p);
  }
  const { pub } = await buy(company({ email: 'logo@empresa.com.br' }));
  assert.match((await new Browser(t.base).get(`/pedido/${pub}`)).text, /href="https:\/\/www\.evolumen\.com\.br" class="corp-top__logo"/);
});

test('só online: sem seletor e sem aviso presencial', async () => {
  await q('UPDATE courses SET price_presencial_cents = NULL WHERE id=$1', [EV.id]);
  const pg = (await new Browser(t.base).get('/palestras/escuta-ativa')).text;
  assert.doesNotMatch(pg, /deslocamento/); assert.doesNotMatch(pg, /value="presencial"/);
  assert.equal((await buy(company({ modality: 'presencial' }))).r.status, 422);
  await q('UPDATE courses SET price_presencial_cents = 550000 WHERE id=$1', [EV.id]);
});

test('checkout: empresa (CNPJ) paga online, sem conta e sem matrícula, e-mails pela Corporate', async () => {
  const page = (await new Browser(t.base).get('/palestras/escuta-ativa/comprar?m=presencial')).text;
  assert.match(page, /Empresa \(CNPJ\)/); assert.match(page, /Pessoa física \(CPF\)/); assert.match(page, /value="presencial" checked/);
  const { r, pub } = await buy(company()); assert.equal(r.status, 303);
  const o = await orderBy(pub);
  assert.equal(o.status, 'pending'); assert.equal(o.price_cents, 350000); assert.equal(o.modality, 'online'); assert.equal(o.user_id, null);
  assert.equal(o.buyer.kind, 'company'); assert.equal(o.buyer.name, 'Empresa Exemplo Ltda'); assert.equal(o.buyer.contact, 'Paula RH');
  const users0 = (await q('SELECT count(*)::int n FROM users')).rows[0].n; mailer.memory.length = 0;
  await sim(o.public_id, 'approved');
  const o2 = await orderBy(pub);
  assert.equal(o2.status, 'approved'); assert.equal(o2.refund_until, null);
  assert.equal((await q('SELECT count(*)::int n FROM users')).rows[0].n, users0, 'nenhuma conta de aluno é criada');
  assert.equal((await q('SELECT count(*)::int n FROM enrollments WHERE course_id=$1', [EV.id])).rows[0].n, 0);
  const mine = mailer.memory.filter((m) => /palestra/.test(m.template || ''));
  assert.ok(mine.some((m) => m.template === 'palestra_comprador' && m.to === o.buyer.email), 'RH recebe a confirmação');
  assert.ok(mine.some((m) => m.template === 'palestra_admin'), 'você recebe o aviso com os dados da empresa');
  const adminMail = mine.find((m) => m.template === 'palestra_admin'); assert.match(adminMail.html, /Empresa Exemplo Ltda/); assert.match(adminMail.html, /11\.222\.333\/0001/);
  assert.doesNotMatch(mine.find((m) => m.template === 'palestra_comprador').html, /deslocamento/, 'online não leva aviso');
  const done = (await new Browser(t.base).get(`/pedido/${pub}`)).text; assert.match(done, /Pagamento aprovado/); assert.match(done, /theme-corp/);
  const bell = (await q("SELECT title FROM notifications WHERE kind='sale' ORDER BY id DESC LIMIT 1")).rows[0]; assert.match(bell.title, /contratou uma palestra/);
});

test('presencial: valor próprio e aviso na confirmação e no e-mail', async () => {
  const { r, pub } = await buy(company({ modality: 'presencial', method: 'card' })); assert.equal(r.status, 303);
  const o = await orderBy(pub); assert.equal(o.price_cents, 550000); assert.equal(o.modality, 'presencial'); mailer.memory.length = 0;
  await sim(o.public_id, 'approved');
  const buyerMail = mailer.memory.find((m) => m.template === 'palestra_comprador'); assert.match(buyerMail.html, /deslocamento, hospedagem e alimentação/);
  assert.match((await new Browser(t.base).get(`/pedido/${pub}`)).text, /deslocamento, hospedagem e alimentação/);
});

test('pessoa física (CPF) e validações', async () => {
  const ok = await buy(person()); assert.equal(ok.r.status, 303);
  const o = await orderBy(ok.pub); assert.equal(o.buyer.kind, 'person'); assert.equal(o.buyer.name, 'Carlos Pessoa');
  const badCnpj = await buy(company({ cnpj: '11222333000100' })); assert.equal(badCnpj.r.status, 422); assert.match(badCnpj.r.text, /CNPJ inválido/);
  const badCpf = await buy(person({ cpf: '11111111111' })); assert.equal(badCpf.r.status, 422); assert.match(badCpf.r.text, /CPF inválido/);
  const noAccept = await buy(company({ accept: '' })); assert.equal(noAccept.r.status, 422);
  const noRazao = await buy(company({ name: '' })); assert.equal(noRazao.r.status, 422); assert.match(noRazao.r.text, /razão social/);
  const keep = await buy(company({ cnpj: '123', trade_name: 'Mantido SA' })); assert.match(keep.r.text, /Mantido SA/, 'dados digitados são mantidos');
  const dt = await buy(company({ desired_date: '2027-03-10', notes: 'Prefiro manhã' })); const od = await orderBy(dt.pub); assert.equal(od.buyer.desired_date, '2027-03-10'); assert.equal(od.buyer.notes, 'Prefiro manhã');
  assert.equal((await buy(company({ modality: 'invalida' }))).r.status, 422);
});

test('mesma empresa clicando duas vezes não gera duas cobranças', async () => {
  const d = company({ email: 'duplo@empresa.com.br' });
  const a = await buy(d); const b = await buy(d); assert.equal(a.pub, b.pub);
});

test('sem promoção, cupom ou afiliado nas palestras', async () => {
  await q("INSERT INTO promotions (name, kind, percent, starts_at, ends_at, status, all_products) VALUES ('BF','percent',50, now() - interval '1 hour', now() + interval '1 day','active',TRUE)").catch(() => {});
  require('../src/promotions').invalidate(); await require('../src/promotions').refresh(true);
  assert.equal(C.effectivePrice(EV).cents, 350000);
  assert.equal(S.pricing(EV, null, { modality: 'presencial' }).final, 550000);
  const pg = (await new Browser(t.base).get('/palestras/escuta-ativa')).text; assert.doesNotMatch(pg, /promobar/i);
  await q("UPDATE promotions SET status='inactive'"); require('../src/promotions').invalidate(); await require('../src/promotions').refresh(true);
  const cf = (await admin.get('/admin/cortesias')).text; assert.doesNotMatch(cf, /Escuta ativa nas equipes/);
  const cp = (await admin.get('/admin/cupons/novo')).text; assert.doesNotMatch(cp, /Escuta ativa nas equipes/);
});

test('reembolso manual: cancelar palestra e reembolsar, e-mail ao comprador', async () => {
  const { pub } = await buy(company({ email: 'reembolso@empresa.com.br' })); const o = await orderBy(pub); await sim(o.public_id, 'approved');
  const det = (await admin.get(`/admin/vendas/${o.id}`)).text; assert.match(det, /Cancelar palestra e reembolsar/); assert.match(det, /Razão social/); assert.match(det, /CNPJ/); assert.match(det, /Responsável/);
  mailer.memory.length = 0;
  const r = await admin.post(`/admin/vendas/${o.id}/reembolsar`, {}, `/admin/vendas/${o.id}`); assert.equal(r.status, 303);
  assert.equal((await orderBy(pub)).status, 'refunded');
  assert.ok(mailer.memory.some((m) => m.template === 'palestra_reembolso' && m.to === 'reembolso@empresa.com.br'));
  assert.match((await new Browser(t.base).get(`/pedido/${pub}`)).text, /devolvido/);
});

test('cópia da venda e do reembolso para o comercial (RESEND_CORP_NOTIFY_TO)', async () => {
  const cfg = t.cfg; const old = cfg.corpNotifyTo; cfg.corpNotifyTo = ['comercial@evolumen.com.br'];
  try {
    const { pub } = await buy(company({ email: 'copia@empresa.com.br' })); const o = await orderBy(pub); mailer.memory.length = 0;
    await sim(o.public_id, 'approved');
    const cp = mailer.memory.find((m) => m.to === 'comercial@evolumen.com.br'); assert.ok(cp, 'comercial recebe a venda'); assert.equal(cp.template, 'palestra_admin'); assert.match(cp.html, /Empresa Exemplo Ltda/);
    assert.doesNotMatch(cp.html, /Belle Planner/, 'e-mail de palestra não leva a marca Belle Planner');
    assert.equal(mailer.memory.filter((m) => m.template === 'palestra_comprador').length, 1);
    mailer.memory.length = 0; await admin.post(`/admin/vendas/${o.id}/reembolsar`, {}, `/admin/vendas/${o.id}`);
    assert.ok(mailer.memory.some((m) => m.to === 'comercial@evolumen.com.br' && /^\[Cópia\]/.test(m.subject)), 'comercial recebe cópia do reembolso');
  } finally { cfg.corpNotifyTo = old; }
});

test('Pix vencido leva ao checkout da palestra', async () => {
  const { pub } = await buy(company({ email: 'vencido@empresa.com.br' })); const o = await orderBy(pub);
  await q("UPDATE orders SET pix_expires_at = now() - interval '10 minutes' WHERE id=$1", [o.id]); mailer.memory.length = 0;
  const pend = []; assert.equal(await S.sweepExpired(t.cfg, (p) => pend.push(p)), 1); await Promise.all(pend);
  const m = mailer.memory.find((x) => x.template === 'pix_vencido' && x.to === 'vencido@empresa.com.br');
  assert.ok(m); assert.match(m.html, new RegExp('/palestras/escuta-ativa/comprar')); assert.match(m.html, /palestra/);
});

test('vendas e financeiro: modalidade, tipo e curso comum intacto', async () => {
  const v = (await admin.get('/admin/vendas?modalidade=presencial')).text; assert.match(v, /Palestra · Presencial/); assert.doesNotMatch(v, /Palestra · Online/);
  const f = (await admin.get('/admin/financeiro?tipo=event')).text; assert.match(f, /Eventos e palestras/); assert.match(f, /Escuta ativa nas equipes/); assert.doesNotMatch(f, /<td data-l="Nome">Curso normal/);
  assert.equal((await admin.get('/admin/financeiro?tipo=course')).status, 200);
  assert.equal((await new Browser(t.base).get('/cursos/curso-normal')).status, 200);
  assert.equal((await new Browser(t.base).get('/checkout/curso-normal')).status, 200);
});

test('Resend da Corporate: chave, remetente e reply-to próprios, só nas palestras', async () => {
  const sent = []; const real = global.fetch;
  global.fetch = async (url, opt) => { if (String(url).includes('resend.com')) { sent.push({ opt, body: JSON.parse(opt.body) }); return { ok: true, json: async () => ({ id: 'x' }) }; } return real(url, opt); };
  try {
    const cfg = { mailTransport: 'resend', resendApiKey: 'KEY_ACADEMY', resendFrom: 'noreply@belleplanner.com.br', corpResendApiKey: 'KEY_CORP', corpResendFrom: 'palestras@mail.evolumen.com.br', corpReplyTo: 'contato@evolumen.com.br' };
    await mailer.send(cfg, { to: 'a@b.com', subject: 'x', html: 'x', text: 'x', template: 't1', channel: 'corporate' });
    await mailer.send(cfg, { to: 'a@b.com', subject: 'x', html: 'x', text: 'x', template: 't2' });
    await mailer.send({ ...cfg, corpResendApiKey: '' }, { to: 'a@b.com', subject: 'x', html: 'x', text: 'x', template: 't3', channel: 'corporate' });
  } finally { global.fetch = real; }
  assert.equal(sent[0].opt.headers.Authorization, 'Bearer KEY_CORP'); assert.match(sent[0].body.from, /EvoLumen Corporate <palestras@mail\.evolumen\.com\.br>/); assert.equal(sent[0].body.reply_to, 'contato@evolumen.com.br');
  assert.equal(sent[1].opt.headers.Authorization, 'Bearer KEY_ACADEMY'); assert.match(sent[1].body.from, /EvoLumen Academy/); assert.equal(sent[1].body.reply_to, undefined);
  assert.equal(sent[2].opt.headers.Authorization, 'Bearer KEY_ACADEMY', 'sem a configuração da Corporate, cai no envio comum');
});

test('mesmo e-mail comprando para empresas diferentes gera pedidos diferentes', async () => {
  const a = await buy(company({ email: 'contador@escritorio.com.br' })); const b = await buy(company({ email: 'contador@escritorio.com.br', cnpj: cnpj('44555666'), name: 'Outra Empresa SA' }));
  assert.notEqual(a.pub, b.pub); assert.equal((await orderBy(b.pub)).buyer.name, 'Outra Empresa SA');
});
