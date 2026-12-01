'use strict';
// EvoLumen Corporate: palestras vendidas por link (/palestras/<slug>), sem vitrine, sem conta, sem login.
const express = require('express');
const rateLimit = require('express-rate-limit');
const C = require('./courses');
const S = require('./sales');
const E = require('./events');
const { audit } = require('./audit');
const views = require('./views/events');

function build(cfg, h) {
  const r = express.Router();
  const limit = cfg.isTest ? (req, res, next) => next() : rateLimit({ windowMs: 15 * 60 * 1000, limit: 40, standardHeaders: 'draft-7', legacyHeaders: false,
    handler: (req, res, next) => { const e = new Error('Muitas tentativas. Aguarde alguns minutos e tente de novo.'); e.status = 429; e.expose = true; next(e); } });
  const isAdmin = (req) => !!(req.user && req.user.role === 'admin');

  async function load(req, next) {
    const c = await C.bySlug(req.params.slug, { includeDrafts: isAdmin(req) });
    if (!c || c.product_type !== 'event') { next(); return null; }
    return c;
  }
  const published = (c) => c.status === 'published' && c.published_at && new Date(c.published_at) <= new Date();

  r.get('/palestras/:slug', async (req, res, next) => {
    const course = await load(req, next); if (!course) return;
    res.send(views.eventPage({ ...h.appCtx(req, res), course, preview: !published(course), open: cfg.paymentsEnabled && !!S.eventModalities(course).length }));
  });

  async function guard(req, res, next) {
    const course = await load(req, next); if (!course) return null;
    if (!published(course)) { next(); return null; }
    if (!cfg.paymentsEnabled || !S.eventModalities(course).length) { h.setFlash(res, 'info', 'A compra desta palestra ainda não está aberta.'); res.redirect(303, `/palestras/${course.slug}`); return null; }
    if (isAdmin(req)) { h.setFlash(res, 'info', 'Administradores não compram. Para testar, abra este link em uma janela anônima.'); res.redirect(303, `/palestras/${course.slug}`); return null; }
    const docs = await S.publishedDocs();
    if (!docs.terms || !docs.privacy) throw Object.assign(new Error('A compra está temporariamente indisponível. Tente de novo em instantes.'), { status: 503, expose: true });
    return { course, docs };
  }
  const pick = (course, m) => { const ok = S.eventModalities(course); return ok.includes(m) ? m : ok[0]; };

  r.get('/palestras/:slug/comprar', async (req, res, next) => {
    const g = await guard(req, res, next); if (!g) return;
    res.send(views.checkoutPage({ ...h.appCtx(req, res), course: g.course, modality: pick(g.course, String(req.query.m || '')), values: { kind: 'company', method: 'pix' }, docs: g.docs }));
  });

  r.post('/palestras/:slug/comprar', limit, async (req, res, next) => {
    const g = await guard(req, res, next); if (!g) return;
    const { course, docs } = g;
    const b = { ...req.body };
    if (b.kind === 'person') b.name = b.person_name;
    const { errors, buyer } = E.parseBuyer(b);
    const asked = String(req.body.modality || '');
    const modality = S.eventModalities(course).includes(asked) ? asked : null;
    if (!modality) errors.modality = 'Escolha a modalidade.';
    const method = req.body.method === 'card' ? 'card' : req.body.method === 'pix' ? 'pix' : null;
    if (!method) errors.method = 'Escolha a forma de pagamento.';
    if (req.body.accept !== '1') errors.accept = 'Para continuar, aceite os Termos de uso e a Política de privacidade.';
    if (Object.keys(errors).length) {
      return res.status(422).send(views.checkoutPage({ ...h.appCtx(req, res), course, modality: modality || pick(course, ''), values: { ...req.body, accept: req.body.accept === '1' }, errors, docs }));
    }
    const order = await S.createOrder(cfg, req, { course, buyer, method, user: null, coupon: null, renewal: false, docs, modality });
    await audit(req, 'event_checkout_started', { entity: 'order', entityId: order.id, meta: { course: course.id, method, modalidade: modality } });
    res.redirect(303, `/pedido/${order.public_id}`);
  });

  return r;
}

module.exports = { build };
