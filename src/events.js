'use strict';
// EvoLumen Corporate: palestras para empresas. Dados do comprador (empresa ou pessoa física) e textos fixos.
const V = require('./validation');

const PRESENCIAL_NOTICE = 'Além do valor da palestra, há custos de deslocamento, hospedagem e alimentação do profissional, que serão combinados com o RH depois da compra.';
const MODALITY = { online: 'Online', presencial: 'Presencial' };
const modalityLabel = (m) => MODALITY[m] || 'Online';
const clip = (v, n) => String(v || '').replace(/\s+/g, ' ').trim().slice(0, n);

// Valida o comprador. kind = 'company' (CNPJ) ou 'person' (CPF). Devolve { errors, buyer }.
function parseBuyer(b) {
  const errors = {};
  const kind = b.kind === 'person' ? 'person' : 'company';
  const email = V.normalizeEmail(b.email);
  if (!email) errors.email = 'Informe um e-mail válido.';
  const phone = V.digits(b.phone);
  if (phone.length < 10 || phone.length > 11) errors.phone = 'Telefone com DDD, 10 ou 11 números.';
  const cep = V.digits(b.cep);
  if (cep.length !== 8) errors.cep = 'CEP com 8 números.';
  const state = clip(b.state, 2).toUpperCase();
  if (!V.UFS.includes(state)) errors.state = 'Informe a UF.';
  const city = clip(b.city, 80);
  if (!city) errors.city = 'Informe a cidade.';
  const buyer = { kind, email, phone, cep, city, state };
  if (kind === 'company') {
    const cnpj = V.digits(b.cnpj);
    if (!V.validCnpj(cnpj)) errors.cnpj = 'CNPJ inválido. Confira os 14 números.';
    const name = clip(b.name, 140);
    if (name.length < 3) errors.name = 'Informe a razão social.';
    const contact = clip(b.contact, 120);
    if (contact.length < 3) errors.contact = 'Informe o nome do responsável.';
    const street = clip(b.street, 200);
    if (street.length < 5) errors.street = 'Informe o endereço (rua, número e bairro).';
    Object.assign(buyer, { cnpj, name, trade_name: clip(b.trade_name, 140), contact, role: clip(b.role, 80), street });
    if (!buyer.role) errors.role = 'Informe o cargo do responsável.';
  } else {
    const cpf = V.digits(b.cpf);
    if (!V.validCpf(cpf)) errors.cpf = 'CPF inválido. Confira os 11 números.';
    const name = clip(b.name, 120);
    if (name.length < 3) errors.name = 'Informe o nome completo.';
    Object.assign(buyer, { cpf, name, contact: name, company: clip(b.company, 140) });
  }
  const d = clip(b.desired_date, 10);
  if (d) { const t = Date.parse(d + 'T12:00:00Z'); if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== d) errors.desired_date = 'Data inválida.'; else buyer.desired_date = d; }
  const notes = String(b.notes || '').replace(/\r\n?/g, '\n').trim().slice(0, 800);
  if (notes) buyer.notes = notes;
  return { errors, buyer };
}

const fmtCnpj = (d) => String(d || '').replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
const fmtCpf = (d) => String(d || '').replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
const fmtDate = (iso) => (iso ? iso.split('-').reverse().join('/') : '');
const fmtPhone = (d) => { const x = String(d || ''); return x.length === 11 ? `(${x.slice(0, 2)}) ${x.slice(2, 7)}-${x.slice(7)}` : x.length === 10 ? `(${x.slice(0, 2)}) ${x.slice(2, 6)}-${x.slice(6)}` : x; };

// Linhas legíveis dos dados do comprador (admin, confirmação e e-mails).
function buyerRows(b) {
  const r = [];
  if (b.kind === 'person') {
    r.push(['Comprador', b.name], ['CPF', fmtCpf(b.cpf)]);
    if (b.company) r.push(['Empresa', b.company]);
  } else {
    r.push(['Razão social', b.name], ['CNPJ', fmtCnpj(b.cnpj)]);
    if (b.trade_name) r.push(['Nome fantasia', b.trade_name]);
    r.push(['Responsável', `${b.contact}${b.role ? ' · ' + b.role : ''}`]);
  }
  r.push(['E-mail', b.email], ['Telefone', fmtPhone(b.phone)], ['Endereço', [b.street, `${b.city}/${b.state}`, b.cep ? 'CEP ' + b.cep.replace(/^(\d{5})(\d{3})$/, '$1-$2') : ''].filter(Boolean).join(' · ')]);
  if (b.desired_date) r.push(['Data pretendida', fmtDate(b.desired_date)]);
  if (b.notes) r.push(['Observações', b.notes]);
  return r;
}

module.exports = { PRESENCIAL_NOTICE, MODALITY, modalityLabel, parseBuyer, buyerRows, fmtCnpj, fmtCpf, fmtDate, fmtPhone };
