window.CDL_CONFIG={"whatsapp":"5511960779328","gtmId":"GTM-P5PVR956","ga4Id":"G-PMFXKF7HX1","clarityId":null,"gateway":{"endpoint":"https://t.caminhosdalapategra.com.br/v1/browser-events","project":"cdl","key":"pk_cdl_eAfknXGR5rXCfTVs0vnHyNHL"},"hosts":["www.caminhosdalapategra.com.br"],"leadEndpoint":"https://back.gdigital.com.br/form/register","projects":{"jerivas":"Caminhos da Lapa Jerivás","home-club":"Caminhos da Lapa Home Club","elo":"Caminhos da Lapa ELO","elo-duo":"Caminhos da Lapa ELO DUO","reserva":"Caminhos da Lapa Reserva"},"ids":[["cdl_home","cdl_portfolio","pt-BR"],["cdl_jerivas","jerivas","pt-BR"],["cdl_home_club","home-club","pt-BR"],["cdl_elo","elo","pt-BR"],["cdl_elo_duo","elo-duo","pt-BR"],["cdl_reserva","reserva","pt-BR"],["cdl_privacidade","cdl_portfolio","pt-BR"]],"rotas":{"/jerivas":["project","jerivas"],"/home-club":["project","home-club"],"/elo":["project","elo"],"/eloduo":["project","elo-duo"],"/reserva":["project","reserva"]},"lugares":{"header":".site-header","floating":".quick"},"placementForm":"cdl_formulario","placementWa":"cdl_whatsapp","textoLivre":true,"form":{"phoneLocal":"Número com código de área","msgs":{"name":"Informe seu nome.","project":"Escolha o empreendimento ou “Ainda não decidi”.","email":"Informe um e-mail válido.","renda":"Escolha a faixa de renda. Se preferir, marque “Não informar”.","phoneBr":"Informe um telefone brasileiro válido, com DDD, ou selecione o país correto.","phoneOther":"Informe o número internacional completo, com + ou 00 e o código do país.","phoneCountry":"Informe um telefone válido para o país selecionado.","sending":"Enviando…","ok":"Recebemos o seu cadastro. Um corretor fala com você em breve.","unconfirmed":"O envio foi feito, mas ainda não conseguimos confirmar o recebimento. Para não duplicar seu cadastro, não vamos reenviar.","err":"Não foi possível enviar. Tente de novo.","errNet":"Não conseguimos confirmar o envio pela sua conexão. Tente de novo.","timeout":"O envio demorou além do esperado. Tente de novo.","fallback":"O envio não está habilitado neste endereço. Nada foi enviado."}},"waGate":{"title":"Fale com um corretor sobre {page} direto no WhatsApp","reasons":[["informacoes","receber mais informações","Receber mais informações"],["visita","agendar uma visita","Agendar uma visita"],["localizacao","receber a localização do stand","Receber a localização do stand"],["disponibilidade","verificar a disponibilidade","Verificar a disponibilidade"],["valores","conhecer valores e condições de pagamento","Conhecer valores e condições de pagamento"],["plantas","receber plantas e tabela de preços","Receber plantas e tabela de preços"],["duvida","tirar uma dúvida","Tirar uma dúvida"]],"msgReason":"Escolha o motivo do contato.","off":"O cadastro não está habilitado neste endereço. Nada foi enviado e o WhatsApp não foi aberto.","opening":"Solicitação recebida. Estamos abrindo o WhatsApp.","opened":"Abrimos o WhatsApp em outra aba.","blocked":"Solicitação recebida. Abrindo o WhatsApp.","again":"Solicitação recebida. Toque para abrir o WhatsApp.","going":"Abrindo o WhatsApp.","button":"Abrir WhatsApp","okManual":"Recebemos o seu cadastro. Toque no botão para continuar no WhatsApp."}};
(function (w, d) {
"use strict";
if (w.CDLConsent) return;
var C = w.CDL_CONFIG || {};
var KEY = "cdl.consent.v3";
var DAYS = 365, TTL = DAYS * 86400000;
var GTM = C.gtmId || "", CLARITY = C.clarityId || "";
var HOSTS = Array.isArray(C.hosts) ? C.hosts : [];
var live = HOSTS.indexOf(w.location.hostname) !== -1;
var PUBLIC_SUFFIXES = ["com.br", "net.br", "org.br", "gov.br", "edu.br"];
var state = null, gtmStarted = false, clarityStarted = false, ui = null, manage = null, opened = false;
var zero = { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
w.dataLayer = w.dataLayer || [];
function gtag() { w.dataLayer.push(arguments); }
function flags(p) {
return {
analytics_storage: p && p.analytics ? "granted" : "denied",
ad_storage: p && p.marketing ? "granted" : "denied",
ad_user_data: p && p.marketing ? "granted" : "denied",
ad_personalization: p && p.marketing ? "granted" : "denied"
};
}
var GA = /^G-[A-Z0-9]{6,12}$/.test(String(C.ga4Id || "")) ? String(C.ga4Id) : "";
function gate(p) {
if (!GA) return;
try { w["ga-disable-" + GA] = !(live && p && p.analytics === true); } catch (e) {}
}
gate(null);
gtag("consent", "default", zero);
w.dataLayer.push({ event: "default_consent", analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
try { w.localStorage.removeItem("cdl.consent.v1"); } catch (e) {}
try { w.sessionStorage.removeItem("cdl.toque.v1"); w.sessionStorage.removeItem("cdl.lead.pending.v1"); } catch (e) {}
var META = !!(C.gateway && C.gateway.key), UPDN = META ? 3 : 2;
function parse(raw) {
try {
var p = JSON.parse(raw);
if (!p || p.version !== 3 || typeof p.analytics !== "boolean" || typeof p.marketing !== "boolean" || !Number.isSafeInteger(p.savedAt) || !Number.isSafeInteger(p.expiresAt)) return null;
if (p.savedAt > Date.now() || p.expiresAt !== p.savedAt + TTL || p.expiresAt <= Date.now()) return null;
return { version: 3, analytics: p.analytics, marketing: p.marketing, upd: p.updNotice===UPDN && p.upd===true && p.analytics && p.marketing, updNotice:p.updNotice===UPDN?UPDN:0, metaNotice:p.metaNotice===1?1:0, originNotice:p.originNotice===1?1:0, savedAt: p.savedAt, expiresAt: p.expiresAt };
} catch (e) { return null; }
}
var REV_KEY = "cdl.consent.v3.revoked";
function tomb() {
try {
var t = JSON.parse(w.sessionStorage.getItem(REV_KEY));
if (t && Number.isSafeInteger(t.at) && typeof t.analytics === "boolean" && typeof t.marketing === "boolean") return t;
} catch (e) {}
return null;
}
function peek() { try { return { rec: parse(w.localStorage.getItem(KEY)) }; } catch (e) { return null; } }
function grants(rec, p) { return !!rec && ((rec.analytics && !p.analytics) || (rec.marketing && !p.marketing) || (rec.upd && !p.upd)); }
function read() {
var r; try { r = parse(w.localStorage.getItem(KEY)); } catch (e) { return null; }
var t = r && tomb();
if (t && r.savedAt <= t.at) r = { version: 3, analytics: r.analytics && t.analytics, marketing: r.marketing && t.marketing, upd:!!(r.upd && t.upd===true && t.analytics && t.marketing), updNotice:r.updNotice, metaNotice:r.metaNotice, originNotice:r.originNotice, savedAt: r.savedAt, expiresAt: r.expiresAt };
return r;
}
function allowed(kind) { if (kind === "meta") return !!(META && live && state && state.marketing === true && state.metaNotice === 1); return !!(live && state && state[kind] === true); }
function cookieDomains(host) {
var out = ["", host, "." + host], labels = String(host).split(".");
for (var i = 1; i <= labels.length - 2; i++) {
var cand = labels.slice(i).join(".");
if (cand.indexOf(".") === -1 || PUBLIC_SUFFIXES.indexOf(cand) !== -1) continue;
out.push("." + cand);
}
return out;
}
var COOKIE_RE = /^(?:_ga(?:_|$)|_gid$|_gat(?:_|$)|_gcl_|_clck$|_clsk$|_fbp$|_fbc$)/;
var STORAGE_RE = /^(?:_ga|_gcl|_clck|_clsk|clarity)/i;
function cleanup() {
try {
var names = d.cookie.split(";").map(function (x) { return x.split("=")[0].trim(); }).filter(function (k) { return COOKIE_RE.test(k); });
var domains = cookieDomains(w.location.hostname);
names.forEach(function (name) {
domains.forEach(function (domain) {
d.cookie = name + "=; Max-Age=0; path=/; SameSite=Lax" + (domain ? "; domain=" + domain : "");
});
});
} catch (e) {}
["localStorage", "sessionStorage"].forEach(function (name) {
var s;
try { s = w[name]; } catch (e) { return; }
try {
var drop = [];
for (var i = 0; i < s.length; i++) { var k = s.key(i); if (k && STORAGE_RE.test(k)) drop.push(k); }
drop.forEach(function (k) { s.removeItem(k); });
} catch (e) {}
});
}
function clarityConsent(p) {
if (typeof w.clarity !== "function") return;
var s = flags(p);
try { w.clarity("consentv2", { ad_Storage: s.ad_storage, analytics_Storage: s.analytics_storage }); } catch (e) {}
if (!p || !p.analytics) { try { w.clarity("consent", false); } catch (e) {} }
}
function maskForms() {
try { var f = d.querySelectorAll("form"); for (var n = 0; n < f.length; n++) f[n].setAttribute("data-clarity-mask", "true"); } catch (e) {}
}
function loadClarity() {
if (!live || !CLARITY || clarityStarted || !state || !state.analytics) return;
clarityStarted = true;
try { if (w.__cdlClarityLoaded || d.querySelector("script[src*='clarity.ms/tag/']")) return; } catch (e) {}
w.__cdlClarityLoaded = true;
maskForms();
if (d.readyState === "loading" && d.addEventListener) d.addEventListener("DOMContentLoaded", maskForms);
if (typeof w.clarity !== "function") w.clarity = function () { (w.clarity.q = w.clarity.q || []).push(arguments); };
clarityConsent(state);
var j = d.createElement("script"); j.async = true; j.src = "https://www.clarity.ms/tag/" + encodeURIComponent(CLARITY);
j.setAttribute("data-cdl-clarity", "");
d.head.appendChild(j);
}
function loadGTM() {
if (!live || !GTM || !GA || gtmStarted) return;
gtmStarted = true;
w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
var j = d.createElement("script"); j.async = true; j.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM);
j.setAttribute("data-cdl-gtm-v3", "");
j.onload = function () { gate(state); if (state) gtag("consent", "update", flags(state)); clarityConsent(state); };
d.head.appendChild(j);
}
var wvStarted = false;
function loadWV() {
if (!live || wvStarted) return;
wvStarted = true;
var j = d.createElement("script"); j.async = true; j.src = "/resf-web-vitals.js?v=1";
j.setAttribute("data-resf-site", "cdl");
d.head.appendChild(j);
}
function same(a, b) { return !!a === !!b && (!a || (a.analytics === b.analytics && a.marketing === b.marketing && !!a.upd===!!b.upd)); }
function announce(p) {
if (!p) return;
var f = flags(p);
var event = p.analytics && p.marketing ? "cdl_consent_accept" : !p.analytics && !p.marketing ? "cdl_consent_reject" : "cdl_consent_preferences";
w.dataLayer.push({
event: event, cdl_consent_version: 3, cdl_consent_analytics: p.analytics, cdl_consent_marketing: p.marketing,
analytics_storage: f.analytics_storage, ad_storage: f.ad_storage, ad_user_data: f.ad_user_data, ad_personalization: f.ad_personalization
});
}
function apply(p, notify) {
var previous = state;
state = p;
gate(p);
gtag("consent", "update", flags(p));
if (!live) return;
if (p && (p.analytics || p.marketing)) loadGTM();
if (p && p.analytics) loadWV();
if (p && p.analytics) loadClarity();
clarityConsent(p);
if (notify || (p && !previous && gtmStarted)) announce(p);
if (notify && !same(previous, p)) d.dispatchEvent(new Event("cdl:consent-changed"));
}
function staleNotice(p) { return !!p && (p.analytics || p.marketing) && (p.originNotice !== 1 || (META && p.marketing && p.metaNotice !== 1)); }
function syncUPDPreference() {
if (!ui) return;
var a=ui.querySelector("[data-cdl-analytics]"), m=ui.querySelector("[data-cdl-marketing]"), u=ui.querySelector("[data-cdl-upd]");
if (!a || !m || !u) return;
u.disabled=!(a.checked && m.checked);
if (u.disabled) u.checked=false;
}
function refreshUI() {
if (!ui) return;
ui.hidden = !!state && !opened && !staleNotice(state);
var news = ui.querySelector("[data-cdl-origin-news]"); if (news) news.hidden = !staleNotice(state);
if (manage) manage.hidden = !ui.hidden;
var a = ui.querySelector("[data-cdl-analytics]"), m = ui.querySelector("[data-cdl-marketing]");
if (a) a.checked = !!(state && state.analytics);
if (m) m.checked = !!(state && state.marketing);
var u=ui.querySelector("[data-cdl-upd]"); if(u)u.checked=!!(state&&state.upd);
syncUPDPreference();
}
function reopen() {
if (!ui) return;
opened = true; refreshUI(); ui.hidden = false;
var options = ui.querySelector("[data-cdl-options]"); if (options) options.hidden = true;
var custom = ui.querySelector("[data-cdl-custom]"); if (custom) custom.setAttribute("aria-expanded", "false");
var rej = ui.querySelector("[data-cdl-reject]"); if (rej) rej.focus({ preventScroll: true });
}
function save(analytics, marketing, upd) {
var prior = state, now = Date.now();
var p = { version: 3, analytics: analytics === true, marketing: marketing === true, upd:upd===true&&analytics===true&&marketing===true, updNotice:UPDN, metaNotice:META?1:0, originNotice:1, savedAt: now, expiresAt: now + TTL };
var persisted = false;
try { w.localStorage.setItem(KEY, JSON.stringify(p)); persisted = true; } catch (e) {}
var revoked = !!prior && ((prior.analytics && !p.analytics) || (prior.marketing && !p.marketing) || (prior.upd && !p.upd));
var tagRevoked = !!prior && ((prior.analytics && !p.analytics) || (prior.marketing && !p.marketing));
gate(p);
var safeReload = true;
try {
if (!persisted && revoked) {
safeReload = false;
try { w.localStorage.removeItem(KEY); } catch (e) {}
var v = peek();
if (v && !grants(v.rec, p)) safeReload = true;
else {
try { w.sessionStorage.setItem(REV_KEY, JSON.stringify({ at: now, analytics: p.analytics, marketing: p.marketing, upd:p.upd===true })); } catch (e) {}
var t = tomb();
safeReload = !!t && t.at === now && t.analytics === p.analytics && t.marketing === p.marketing && !!t.upd===!!p.upd;
}
} else if (persisted) { try { w.sessionStorage.removeItem(REV_KEY); } catch (e) {} }
} catch (e) { safeReload = false; }
try { if (tagRevoked) cleanup(); } catch (e) {}
apply(p, !same(prior, p));
if (live && staleNotice(prior) && same(prior, p)) d.dispatchEvent(new Event("cdl:consent-changed"));
opened = false; refreshUI();
if (manage && !manage.hidden) manage.focus({ preventScroll: true });
if (!persisted && ui) {
var note = ui.querySelector("[data-cdl-storage-warning]");
if (note) { note.hidden = false; ui.hidden = false; opened = true; if (manage) manage.hidden = true; }
}
if (tagRevoked && safeReload) w.location.reload();
return true;
}
function mount() {
if (ui) return;
ui = d.querySelector("[data-cdl-consent]");
manage = d.querySelector("[data-cdl-manage]");
if (!ui) return;
var on = function (sel, fn) { var el = ui.querySelector(sel); if (el) el.addEventListener("click", fn); };
on("[data-cdl-accept]", function () { save(true, true, true); });
on("[data-cdl-reject]", function () { save(false, false); });
on("[data-cdl-custom]", function () {
var o = ui.querySelector("[data-cdl-options]"); o.hidden = !o.hidden; this.setAttribute("aria-expanded", String(!o.hidden));
});
["[data-cdl-analytics]", "[data-cdl-marketing]"].forEach(function (sel) {
var el=ui.querySelector(sel); if (el) el.addEventListener("change", syncUPDPreference);
});
on("[data-cdl-save]", function () {
save(ui.querySelector("[data-cdl-analytics]").checked, ui.querySelector("[data-cdl-marketing]").checked, ui.querySelector("[data-cdl-upd]").checked);
});
if (manage) manage.addEventListener("click", reopen);
d.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest("[data-cdl-open-prefs]")) reopen(); });
refreshUI();
}
w.CDLConsent = Object.freeze({
get: function () { return state ? Object.assign({}, state) : null; },
allowed: allowed, save: save, signals: function () { return flags(state); },
open: reopen, version: 3, cookieDomains: cookieDomains
});
apply(read(), false);
if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", mount, { once: true }); else mount();
w.addEventListener("storage", function (e) {
if (e.key !== null && e.key !== KEY) return;
var p = read(), previous = state;
if (same(previous, p)) return;
var revoked = !!previous && ((previous.analytics && !(p && p.analytics)) || (previous.marketing && !(p && p.marketing)));
gate(p);
if (revoked) cleanup();
apply(p, true); opened = false; refreshUI();
if (revoked) w.location.reload();
});
w.addEventListener("pageshow", function (e) {
if (!e.persisted || !state) return;
var p = read();
if (!((state.analytics && !(p && p.analytics)) || (state.marketing && !(p && p.marketing)))) {
if (!same(state, p)) { apply(p, true); refreshUI(); }
return;
}
e.stopImmediatePropagation();
gate(p); cleanup(); w.location.reload();
});
})(window, document);
(function (root, factory) {
'use strict';
if (typeof module === 'object' && module.exports) module.exports = factory;
else root.RESFCreateUPD = factory;
})(typeof globalThis === 'object' ? globalThis : this, function createUPD(options) {
'use strict';
const w = options.window;
const project = options.project;
const hosts = {cdl: 'www.caminhosdalapategra.com.br'};
const host = hosts[project];
if (!host || typeof options.hasConsent !== 'function') throw new Error('Invalid UPD configuration');
const key = project + '.upd.pending.v1';
const TTL = 60_000, HASH_BUDGET = 350, ID = /^[A-Za-z0-9_-]{8,80}$/, HASH = /^[a-f0-9]{64}$/;
let active = null, revision = 0, timer, pendingTimer;
const now = options.now || Date.now;
function eligible() { return w.location.protocol === 'https:' && w.location.hostname === host; }
function thanks() { return /^\/obrigado\/?$/.test(w.location.pathname); }
function allowed() { try { return eligible() && options.hasConsent() === true; } catch (_) { return false; } }
function erase() {
try { w.sessionStorage.removeItem(key); return w.sessionStorage.getItem(key) === null; } catch (_) { return false; }
}
function clearMemory() { active = null; if (timer !== undefined) w.clearTimeout(timer); timer = undefined; }
function clear() { revision++; clearMemory(); if (pendingTimer !== undefined) w.clearTimeout(pendingTimer); pendingTimer = undefined; erase(); }
function emailValue(value) {
const e = typeof value === 'string' ? value.trim().toLowerCase() : '';
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || e.length > 254) return '';
const [local, domain] = e.split('@');
const normalized = domain === 'gmail.com' || domain === 'googlemail.com' ? local.replace(/\./g, '') : local;
return normalized ? normalized + '@' + domain : '';
}
function phoneValue(value) { return typeof value === 'string' && /^\+[1-9]\d{9,14}$/.test(value) ? value : ''; }
async function hash(s) {
if (!s) return undefined;
const buf = await w.crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2,'0')).join('');
}
function validPayload(p) {
return p && typeof p === 'object' && !Array.isArray(p) && typeof p.sha256_email_address === 'string' &&
Object.entries(p).every(([k,v]) => (k === 'sha256_email_address' || k === 'sha256_phone_number') && typeof v === 'string' && HASH.test(v));
}
function validId(v) { return typeof v === 'string' && ID.test(v); }
function validEnvelope(o, binding) {
return o && Object.keys(o).sort().join(',') === 'binding,exp,iat,p,v' && o.v === 1 && validId(o.binding) && o.binding === binding &&
Number.isSafeInteger(o.iat) && Number.isSafeInteger(o.exp) && o.exp - o.iat === TTL && o.iat <= now() && now() < o.exp && validPayload(o.p);
}
async function stage({ack, binding, email, phone, consentAtSubmit} = {}) {
clear(); const run = revision;
if (ack !== true || consentAtSubmit !== true || !allowed() || thanks() || !validId(binding) || !erase()) return false;
const e = emailValue(email), p = phoneValue(phone);
if (!e) return false;
let deadline;
try {
const values = await Promise.race([
Promise.all([hash(e), hash(p)]),
new Promise(resolve => { deadline = w.setTimeout(() => resolve(null), HASH_BUDGET); })
]);
if (!values || run !== revision || !allowed()) return false;
const payload = {};
if (values[0]) payload.sha256_email_address = values[0];
if (values[1]) payload.sha256_phone_number = values[1];
if (!validPayload(payload)) return false;
const iat = now();
const encoded = JSON.stringify({v:1,binding,iat,exp:iat+TTL,p:payload});
w.sessionStorage.setItem(key, encoded);
pendingTimer = w.setTimeout(() => {
try { if (w.sessionStorage.getItem(key) === encoded) erase(); } catch (_) {}
}, TTL);
return true;
} catch (_) { if (run === revision) clear(); return false; }
finally { if (deadline !== undefined) w.clearTimeout(deadline); }
}
function consume(binding, eventId) {
revision++; clearMemory();
if (pendingTimer !== undefined) w.clearTimeout(pendingTimer); pendingTimer = undefined;
let raw;
try { raw = w.sessionStorage.getItem(key); } catch (_) { return false; }
if (!erase() || !allowed() || !thanks() || !validId(binding) || !validId(eventId)) return false;
try {
const o = JSON.parse(raw);
if (!validEnvelope(o,binding)) return false;
active = {eventId, exp:o.exp, p:Object.freeze({...o.p})};
timer = w.setTimeout(clearMemory, Math.max(0,o.exp-now()));
return true;
} catch (_) { return false; }
}
function read(eventName,eventId) {
if (!allowed() || !thanks()) { clear(); return undefined; }
if (!active || active.exp <= now()) { clearMemory(); return undefined; }
if (eventName !== project+'_lead_success' || eventId !== active.eventId) return undefined;
return {...active.p};
}
function purgeExpired() {
if (!allowed()) { clear(); return; }
try { const raw=w.sessionStorage.getItem(key); if (raw === null) return; const o=JSON.parse(raw); if (!validEnvelope(o,o.binding)) erase(); } catch (_) { erase(); }
}
return Object.freeze({stage,consume,read,clear,purgeExpired});
});
(function(w,d){
'use strict';
if (typeof w.RESFCreateUPD !== 'function' || w.location.hostname !== 'www.caminhosdalapategra.com.br' || w.location.protocol !== 'https:') return;
function allowed(){try{return !!(w.CDLConsent && w.CDLConsent.allowed('analytics') && w.CDLConsent.allowed('marketing') && w.CDLConsent.allowed('upd') && w.CDLConsent.signals().ad_user_data === 'granted');}catch(_){return false;}}
var u=w.RESFCreateUPD({window:w,project:'cdl',hasConsent:allowed});
u.purgeExpired();
function revoke(){if(!allowed())u.clear();}
d.addEventListener('cdl:consent-changed',revoke);
w.addEventListener('pageshow',function(e){if(e.persisted)u.clear();});
w.CDLUPD=Object.freeze({allowed:allowed,stage:u.stage,consume:u.consume,read:u.read,clear:u.clear});
})(window,document);
(function (w, d) {
"use strict";
var HOST = "www.caminhosdalapategra.com.br", G = (w.CDL_CONFIG || {}).gateway || {};
if (w.CDLGW || !w.location || w.location.hostname !== HOST || w.location.protocol !== "https:" || !G.key) return;
var ENDPOINT = G.endpoint + "?k=" + encodeURIComponent(G.key);
var PROJECT = G.project;
var STAGE_KEY = "cdl.gw.lead.v1";
var TTL = 60000;
var FBP_WAIT_MS = 1500;
var FBP_POLL_MS = 100;
var HASH_BUDGET = 350;
var DEFAULT_PRODUCT = "cdl_portfolio";
var ID_RE = /^[A-Za-z0-9_-]{16,128}$/;
var HASH_RE = /^[a-f0-9]{64}$/;
var FBP_RE = /^fb\.\d\.\d{10,13}\.\d{1,20}$/;
var FBC_RE = /^fb\.\d\.\d{10,13}\.[A-Za-z0-9_-]{1,500}$/;
var LABEL_RE = /^[A-Za-z0-9_ .:\-]{1,120}$/;
var sent = Object.create(null);
var pageDone = false;
var thanks = /^\/obrigado\/?$/.test(w.location.pathname);
var stageTimer;
var stageRev = 0; // cada limpeza cancela também o cálculo de hash em andamento
var queue = [];
var waitTimer;
var waitUntil = 0;
function marketingOk() {
try { return !!(w.CDLConsent && w.CDLConsent.allowed("meta")); } catch (_) { return false; }
}
function updOk() {
try {
return !!(w.CDLConsent && w.CDLConsent.allowed("analytics") && w.CDLConsent.allowed("marketing") &&
w.CDLConsent.allowed("upd") && w.CDLConsent.signals().ad_user_data === "granted");
} catch (_) { return false; }
}
function uuid() {
var c = w.crypto;
if (c && c.randomUUID) return c.randomUUID();
var b = new Uint8Array(16);
c.getRandomValues(b);
b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
var h = Array.prototype.map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20);
}
function cookie(name) {
try {
var parts = (d.cookie || "").split(";");
for (var i = 0; i < parts.length; i++) {
var p = parts[i].replace(/^\s+/, "");
if (p.indexOf(name + "=") === 0) return decodeURIComponent(p.slice(name.length + 1));
}
} catch (_) {}
return "";
}
function fbp() { var v = cookie("_fbp"); return FBP_RE.test(v) ? v : ""; }
function fbc() {
var v = cookie("_fbc");
if (FBC_RE.test(v)) return v;
try {
var id = new URLSearchParams(w.location.search).get("fbclid");
if (id && /^[A-Za-z0-9_-]{1,500}$/.test(id)) return "fb.1." + Date.now() + "." + id;
} catch (_) {}
return "";
}
function props() {
var ds = (d.documentElement && d.documentElement.dataset) || {}, out = {};
if (ds.cdlPageIdentity && LABEL_RE.test(ds.cdlPageIdentity)) out.page_identity = ds.cdlPageIdentity;
if (ds.cdlProductIdentity && ds.cdlProductIdentity !== DEFAULT_PRODUCT && LABEL_RE.test(ds.cdlProductIdentity)) out.development = ds.cdlProductIdentity;
return out;
}
function exactProject() {
var ds = (d.documentElement && d.documentElement.dataset) || {};
return !!ds.cdlProductIdentity && ds.cdlProductIdentity !== DEFAULT_PRODUCT;
}
function push(o) { try { (w.dataLayer = w.dataLayer || []).push(o); } catch (_) {} }
function emailNorm(v) {
var e = typeof v === "string" ? v.trim().toLowerCase() : "";
return e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? e : "";
}
function phoneNorm(v) {
var p = typeof v === "string" ? v.replace(/\D/g, "") : "";
return /^[1-9]\d{9,14}$/.test(p) ? p : "";
}
function sha256(s) {
if (!s) return Promise.resolve(undefined);
return w.crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)).then(function (buf) {
return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
});
}
function savedAt() {
var state = null;
try { state = w.CDLConsent.get(); } catch (_) {}
return state && Number.isSafeInteger(state.savedAt) ? state.savedAt : 0;
}
function build(name, id, extra, at) {
if (!marketingOk() || typeof id !== "string" || !ID_RE.test(id)) return null;
var key = name + ":" + id;
if (sent[key]) return null;
sent[key] = 1;
var saved = savedAt();
if (!saved) return null;
var body = {
schema_version: 1,
project_key: PROJECT,
event_name: name,
event_id: id,
occurred_at: at || new Date().toISOString(),
source_url: w.location.origin + w.location.pathname,
consent: { marketing_granted: true, version: "v3", record_ref: "v3:" + saved },
properties: props()
};
var c = fbc();
if (c) body.fbc = c;
if (extra && HASH_RE.test(extra.em || "")) body.em = extra.em;
if (extra && HASH_RE.test(extra.ph || "")) body.ph = extra.ph;
return body;
}
function deliver(body) {
var b = fbp(), cc = cookie("_fbc");
if (b) body.fbp = b;
if (FBC_RE.test(cc)) body.fbc = cc;
try {
w.fetch(ENDPOINT, {
method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
keepalive: true, credentials: "omit", mode: "cors"
}).catch(function () {});
} catch (_) {}
}
function post(name, id, extra) {
var body = build(name, id, extra, null);
if (!body) return false;
deliver(body);
return true;
}
function dropQueue() {
queue = [];
if (waitTimer !== undefined) { w.clearTimeout(waitTimer); waitTimer = undefined; }
}
function flush() {
var items = queue;
dropQueue();
if (!marketingOk()) return;
for (var i = 0; i < items.length; i++) {
var saved = savedAt();
if (!saved) continue;
items[i].consent.record_ref = "v3:" + saved;
deliver(items[i]);
}
}
function poll() {
waitTimer = undefined;
if (!queue.length) return;
if (!marketingOk()) { dropQueue(); return; }
if (fbp() || Date.now() >= waitUntil) flush();
else waitTimer = w.setTimeout(poll, FBP_POLL_MS);
}
function postWhenFbp(name, id) {
var body = build(name, id, null, new Date().toISOString());
if (!body) return false;
if (fbp()) { deliver(body); return true; }
queue.push(body);
if (waitTimer === undefined) {
waitUntil = Date.now() + FBP_WAIT_MS;
waitTimer = w.setTimeout(poll, FBP_POLL_MS);
}
return true;
}
function clearStage() {
stageRev++;
if (stageTimer !== undefined) { w.clearTimeout(stageTimer); stageTimer = undefined; }
try { w.sessionStorage.removeItem(STAGE_KEY); } catch (_) {}
}
function takeStage() {
var raw = null;
try { raw = w.sessionStorage.getItem(STAGE_KEY); w.sessionStorage.removeItem(STAGE_KEY); } catch (_) { return null; }
if (!raw) return null;
try {
var o = JSON.parse(raw), now = Date.now();
if (!o || o.v !== 1 || !Number.isSafeInteger(o.iat) || !Number.isSafeInteger(o.exp) || o.exp - o.iat !== TTL || o.iat > now || now >= o.exp) return null;
var out = {};
if (HASH_RE.test(o.em || "")) out.em = o.em;
if (HASH_RE.test(o.ph || "")) out.ph = o.ph;
return out.em || out.ph ? out : null;
} catch (_) { return null; }
}
function stage(a) {
clearStage();
var rev = stageRev;
if (!a || a.ack !== true || a.consentAtSubmit !== true || thanks || !updOk()) return Promise.resolve(false);
var e = emailNorm(a.email), p = phoneNorm(a.phone);
if (!e && !p) return Promise.resolve(false);
var deadline;
var timeout = new Promise(function (resolve) { deadline = w.setTimeout(function () { resolve(null); }, HASH_BUDGET); });
return Promise.race([Promise.all([sha256(e), sha256(p)]), timeout]).then(function (v) {
w.clearTimeout(deadline);
if (!v || rev !== stageRev || !updOk()) return false;
var iat = Date.now(), o = { v: 1, iat: iat, exp: iat + TTL };
if (v[0]) o.em = v[0];
if (v[1]) o.ph = v[1];
if (!o.em && !o.ph) return false;
try { w.sessionStorage.setItem(STAGE_KEY, JSON.stringify(o)); } catch (_) { return false; }
stageTimer = w.setTimeout(clearStage, TTL);
return true;
}).catch(function () { w.clearTimeout(deadline); if (rev === stageRev) clearStage(); return false; });
}
function lead(o) {
var id = String(o.cdl_event_id || "");
if (!thanks || !ID_RE.test(id)) return;
var extra = updOk() ? takeStage() : (clearStage(), null);
post("Lead", id, extra);
}
function onPush(o) {
if (!o || typeof o !== "object" || typeof o.event !== "string") return;
if (o.event === "cdl_intent" && o.contact_channel === "whatsapp") post("Contact", String(o.cdl_event_id || ""), null);
else if (o.event === "cdl_lead_success") lead(o);
}
function hook() {
var dl = w.dataLayer = w.dataLayer || [];
if (thanks) for (var i = 0; i < dl.length; i++) { try { if (dl[i] && dl[i].event === "cdl_lead_success") onPush(dl[i]); } catch (_) {} }
var orig = dl.push;
dl.push = function () {
var r = orig.apply(this, arguments);
for (var i = 0; i < arguments.length; i++) { try { onPush(arguments[i]); } catch (_) {} }
return r;
};
}
function pageEvents() {
if (pageDone || !marketingOk()) return;
pageDone = true;
var id = uuid();
if (postWhenFbp("PageView", id)) push({ event: "cdl_gw_pageview", cdl_gw_event_id: id });
if (exactProject()) {
var v = uuid();
if (postWhenFbp("ViewContent", v)) push({ event: "cdl_gw_viewcontent", cdl_gw_event_id: v });
}
}
d.addEventListener("cdl:consent-changed", function () { if (!updOk()) clearStage(); if (!marketingOk()) dropQueue(); else pageEvents(); });
w.addEventListener("pagehide", function () { if (queue.length) flush(); });
d.addEventListener("visibilitychange", function () { if (d.visibilityState === "hidden" && queue.length) flush(); });
w.addEventListener("pageshow", function (e) { if (e.persisted) clearStage(); });
w.CDLGW = Object.freeze({ stage: stage });
function start() { hook(); pageEvents(); }
if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", start, { once: true });
else start();
})(window, document);
(function (w) {
"use strict";
var KEY = "cdl.lead.ack.v2", VERSION = 2, TTL = 10 * 60 * 1000, SKEW = 60 * 1000;
var ID_RE = /^[a-z0-9_-]{1,64}$/, SLUG_RE = /^[a-z0-9-]{1,48}$/, NONCE_RE = /^[A-Za-z0-9_-]{8,64}$/;
var LANGS = ["pt-BR", "zh-Hans"];
var USED_KEY = "cdl.lead.ack.used.v1", USED_MAX = 50;
function pairs() { var c = w.CDL_CONFIG; return c && Array.isArray(c.ids) ? c.ids : []; }
function coherent(o) {
var ids = pairs();
for (var i = 0; i < ids.length; i++) if (ids[i][0] === o.page_identity && ids[i][1] === o.product_identity && ids[i][2] === o.lang) {
if (o.project === "") return true;
for (var j = 0; j < ids.length; j++) if (ids[j][1] === o.project && ids[j][1] !== "cdl_portfolio") return true;
}
return false;
}
var KEYS = ["v", "n", "iat", "exp", "project", "page_identity", "product_identity", "lang", "via"];
var VIAS = ["form", "whatsapp"];
function nonce() {
try { if (w.crypto && w.crypto.randomUUID) return w.crypto.randomUUID(); } catch (e) {}
return "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
}
function store() { try { return w.sessionStorage || null; } catch (e) { return null; } }
function valid(o, now) {
if (!o || typeof o !== "object" || Array.isArray(o)) return false;
var ks = Object.keys(o); if (ks.length !== KEYS.length) return false;
for (var i = 0; i < KEYS.length; i++) if (ks.indexOf(KEYS[i]) === -1) return false;
if (o.v !== VERSION || typeof o.n !== "string" || !NONCE_RE.test(o.n)) return false;
if (typeof o.iat !== "number" || typeof o.exp !== "number" || o.exp - o.iat !== TTL) return false;
if (o.iat > now + SKEW || now >= o.exp) return false;
if (typeof o.project !== "string" || (o.project !== "" && !SLUG_RE.test(o.project))) return false;
if (typeof o.page_identity !== "string" || !ID_RE.test(o.page_identity)) return false;
if (typeof o.product_identity !== "string" || !ID_RE.test(o.product_identity)) return false;
if (LANGS.indexOf(o.lang) === -1) return false;
if (o.n.length < 8 || Math.floor(o.iat) !== o.iat || Math.floor(o.exp) !== o.exp) return false;
if (VIAS.indexOf(o.via) === -1) return false;
return coherent(o);
}
function writeBound(snap) {
var s = store(); if (!s || !snap) return false;
var now = Date.now();
var o = { v: VERSION, n: nonce(), iat: now, exp: now + TTL, project: String(snap.project || ""), page_identity: String(snap.page_identity || ""), product_identity: String(snap.product_identity || ""), lang: String(snap.lang || ""), via: String(snap.via || "form") };
if (!valid(o, now)) return false;
try { s.setItem(KEY, JSON.stringify(o)); return o.n; } catch (e) { return false; }
}
var WRITTEN = typeof WeakMap === 'function' ? new WeakMap() : null;
function write(snap) {
if (WRITTEN && snap && typeof snap === 'object') WRITTEN.delete(snap);
var n = writeBound(snap);
if (n && WRITTEN && snap && typeof snap === 'object') WRITTEN.set(snap,n);
return !!n;
}
function takeWrittenBinding(snap) {
if (!WRITTEN || !snap || typeof snap !== 'object') return undefined;
var n = WRITTEN.get(snap); WRITTEN.delete(snap); return n;
}
function usedList(s, now) {
var a = JSON.parse(s.getItem(USED_KEY) || "[]");
if (!Array.isArray(a)) throw new Error("ledger");
a.forEach(function (x) {
if (!Array.isArray(x) || x.length !== 2 || typeof x[0] !== "string" || !NONCE_RE.test(x[0]) || typeof x[1] !== "number" || !isFinite(x[1]) || Math.floor(x[1]) !== x[1]) throw new Error("ledger");
});
return a.filter(function (x) { return x[1] > now; });
}
function register(s, n, exp, now) {
var a; try { a = usedList(s, now); } catch (e) { return "unavailable"; }
for (var i = 0; i < a.length; i++) if (a[i][0] === n) return "used";
if (a.length >= USED_MAX) return "unavailable";
a.push([n, exp]);
try { s.setItem(USED_KEY, JSON.stringify(a)); return "ok"; } catch (e) { return "unavailable"; }
}
var CONVERTIBLE = typeof WeakSet === "function" ? new WeakSet() : null;
var BINDINGS = typeof WeakMap === 'function' ? new WeakMap() : null;
function bindingOf(snap) { return BINDINGS && isConsumed(snap) ? BINDINGS.get(snap) : undefined; }
function isConsumed(snap) { return !!(CONVERTIBLE && snap && typeof snap === "object" && CONVERTIBLE.has(snap)); }
function consume() {
var s = store(); if (!s) return null;
var raw = null; try { raw = s.getItem(KEY); s.removeItem(KEY); } catch (e) { return null; }
if (raw == null) return null;
var o; try { o = JSON.parse(raw); } catch (e) { return null; }
if (!valid(o, Date.now())) return null;
var r = register(s, o.n, o.exp, Date.now());
if (r === "used") return null;
var snap = Object.freeze({ project: o.project, page_identity: o.page_identity, product_identity: o.product_identity, lang: o.lang, via: o.via });
if (r === "ok" && CONVERTIBLE) { CONVERTIBLE.add(snap); if (BINDINGS) BINDINGS.set(snap, o.n); }
return snap;
}
w.CDLLeadMarker = Object.freeze({ key: KEY, ttlMs: TTL, write: write, takeWrittenBinding: takeWrittenBinding, consume: consume, isConsumed: isConsumed, bindingOf: bindingOf });
})(window);
(function (w, d) {
"use strict";
if (w.__cdlMeasurementBound) return;
w.__cdlMeasurementBound = true;
var V = 1, N = "not_applicable";
var ENUMS = Object.freeze({
section_target: ["portfolio", "project", "projects", "region", "guide"],
placement: ["header_nav", "hero", "content", "floating", "footer", "map", "form_46", "whatsapp_modal"],
component_type: ["not_applicable", "logo", "navigation", "area_selector", "gallery", "floorplan", "siteplan", "faq"],
intent_type: ["whatsapp_contact", "request_conditions", "request_project_conditions", "request_plan", "request_location"]
});
var PLACE_MAP = { header: "header_nav", hero: "hero", floating: "floating", content: "content", map: "map", form: "form_46" };
var L = Object.assign({ header: "header.topo", hero: ".hero,.abre", floating: ".wa-float,.barra" }, (w.CDL_CONFIG || {}).lugares);
function uuid() {
try { if (w.crypto && w.crypto.randomUUID) return w.crypto.randomUUID(); } catch (e) {}
return "cdl-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);
}
function pageMeta() {
var s = d.documentElement.dataset || {};
return {
page_identity: String(s.cdlPageIdentity || "cdl_home"),
product_identity: String(s.cdlProductIdentity || "cdl_portfolio"),
route: String(s.cdlRoute || (w.location && w.location.pathname) || "/")
};
}
function isProject() { return pageMeta().product_identity !== "cdl_portfolio"; }
function ok() { return !!(w.CDLConsent && w.CDLConsent.allowed("analytics")); }
function proj(slugOrName) {
var v = String(slugOrName || "").trim(), C = w.CDLForm46 && w.CDLForm46.contract;
if (!v || v === "hub" || !C || v === C.undecided) return N;
if (Object.prototype.hasOwnProperty.call(C.projects, v)) return C.projects[v];
for (var k in C.projects) if (k !== C.undecided && C.projects[k] === v) return v;
return N;
}
function emit(event, funnel, p, eventId) {
if (!ok()) return false;
var o = {
event: event, cdl_event_id: eventId || uuid(), cdl_event_version: V,
page_identity: N, product_identity: N, route: N,
funnel_stage: funnel, placement: N, intent_type: N, contact_channel: N,
project_name: N, offer_name: N, component_type: N, section_target: N, selected_area_m2: null,
filter_dimension: N, filter_value: N, result_count: null, search_state: N, search_location: N, faq_item: N,
form_provider: N, form_id: N, form_name: N, lead_method: N
};
var m = pageMeta(); for (var a in m) o[a] = m[a];
for (var k in p) o[k] = p[k];
w.dataLayer = w.dataLayer || [];
w.dataLayer.push(o);
return true;
}
function el(t) { return t && t.nodeType === 1 ? t : t && t.parentElement || null; }
function pageView() {
if (w.__cdlPageViewSent || !ok()) return;
w.__cdlPageViewSent = true;
emit("cdl_page_view", "discovery", { placement: "content" });
}
function placementOf(t) {
if (t.closest(L.header)) return "header_nav";
if (t.closest(L.hero)) return "hero";
if (t.closest(L.floating)) return "floating";
if (t.closest("footer")) return "footer";
return "content";
}
function section(target, place, extra) {
if (ENUMS.section_target.indexOf(target) === -1 || ENUMS.placement.indexOf(place) === -1) return false;
var o = { section_target: target, placement: place, component_type: "navigation" };
for (var k in extra) o[k] = extra[k];
if (ENUMS.component_type.indexOf(o.component_type) === -1) return false;
return emit("cdl_section_click", "consideration", o);
}
function intent(type, channel, place, project) {
if (ENUMS.intent_type.indexOf(type) === -1) return false;
return emit("cdl_intent", "intent", { intent_type: type, contact_channel: channel, placement: place, project_name: proj(project) });
}
function onClick(e) {
var x = el(e.target); if (!x || !ok()) return;
var wa = x.closest("a[data-wa]");
if (wa) { intent("whatsapp_contact", "whatsapp", PLACE_MAP[wa.getAttribute("data-place")] || placementOf(wa), wa.getAttribute("data-project")); return; }
var a = x.closest("a[href]"); if (!a) return;
var href = a.getAttribute("href") || "", it = a.getAttribute("data-intent");
if (it && href === "#formulario") { intent(it, "form", placementOf(a), pageMeta().product_identity); return; }
if (href.charAt(0) === "#") return;
var u; try { u = new URL(a.href, w.location.origin); } catch (err) { return; }
if (u.origin !== w.location.origin) return;
var clean = function (p) { return p.replace(/\/+$/, "") || "/"; };
var path = clean(u.pathname);
if (path === clean(w.location.pathname)) return;
if (path === "/") { section("portfolio", placementOf(a), { component_type: a.classList.contains("marca") ? "logo" : "navigation" }); return; }
if (path === "/empreendimentos") { section("projects", placementOf(a), {}); return; }
var r = (w.CDL_CONFIG || {}).rotas || {}, hit = Object.prototype.hasOwnProperty.call(r, path) ? r[path] : null;
if (hit) section(hit[0], placementOf(a), hit[0] === "project" ? { project_name: proj(hit[1]) } : {});
}
function formEl(t) { return t && t.closest ? t.closest("#cdl-lead-form,#cdl-wag-form") : null; }
function formProject() {
var f = d.getElementById("cdl-lead-form"); if (!f) return "";
var sel = f.querySelector('[name="project"]');
return (sel && sel.value) || f.getAttribute("data-project") || "";
}
var started = (typeof WeakSet === "function") ? new WeakSet() : { has: function () { return false; }, add: function () {} };
var FORM = { contact_channel: "form", form_provider: "greenn", form_id: 46, form_name: "Caminhos da Lapa", placement: "form_46" };
function formCtx(f) {
var wa = f.id === "cdl-wag-form", o = { project_name: proj(wa ? pageMeta().product_identity : formProject()) };
for (var k in FORM) o[k] = FORM[k];
if (wa) o.placement = "whatsapp_modal";
return o;
}
function start(f) { if (!f || started.has(f)) return; started.add(f); emit("cdl_form_start", "intent", formCtx(f)); }
function onFieldInteraction(e) {
var t = el(e.target); if (!t || !ok()) return;
if (e.type === "focusin" && t.closest && t.closest("#cdl-wag-form")) return;
if (t.matches && t.matches('input:not([type="hidden"]):not([name="website"]),select,textarea')) start(formEl(t));
}
function onSubmit(e) {
var f = formEl(el(e.target)); if (!f || !ok()) return;
start(f);
emit("cdl_form_submit_attempt", "intent", formCtx(f));
}
var ID_RE = /^[a-z0-9_-]{1,64}$/;
function leadSuccess(snap) {
if (w.__cdlLeadSuccessSent || !ok() || !snap) return false;
var pm = pageMeta(), path = String(w.location && w.location.pathname || "").replace(/\/+$/, "");
if (path !== "/obrigado" || pm.route.replace(/\/+$/, "") !== "/obrigado") return false;
if (!w.CDLLeadMarker || typeof w.CDLLeadMarker.isConsumed !== "function" || !w.CDLLeadMarker.isConsumed(snap)) return false;
if (!ID_RE.test(String(snap.page_identity)) || !ID_RE.test(String(snap.product_identity))) return false;
if (snap.lang !== "pt-BR" && snap.lang !== "zh-Hans") return false;
var ids = (w.CDL_CONFIG && w.CDL_CONFIG.ids) || [], okPair = false, okProj = snap.project === "";
for (var i = 0; i < ids.length; i++) {
if (ids[i][0] === snap.page_identity && ids[i][1] === snap.product_identity && ids[i][2] === snap.lang) okPair = true;
if (snap.project !== "" && ids[i][1] === snap.project && ids[i][1] !== "cdl_portfolio") okProj = true;
}
if (!okPair || !okProj) return false;
w.__cdlLeadSuccessSent = true;
var o = { project_name: proj(snap.project), page_identity: snap.page_identity, product_identity: snap.product_identity, lead_method: "green_form_46" };
for (var k in FORM) o[k] = FORM[k];
if (snap.via === "whatsapp") o.placement = "whatsapp_modal";
var id = uuid();
try { if (w.CDLUPD) w.CDLUPD.consume(w.CDLLeadMarker.bindingOf(snap), id); } catch (_) {}
return emit("cdl_lead_success", "lead", o, id);
}
d.addEventListener("click", onClick, true);
d.addEventListener("focusin", onFieldInteraction, true);
d.addEventListener("input", onFieldInteraction, true);
d.addEventListener("pointerdown", onFieldInteraction, true);
d.addEventListener("submit", onSubmit, true);
d.addEventListener("cdl:consent-changed", pageView);
pageView();
w.CDLMeasure = Object.freeze({ ENUMS: ENUMS, emit: emit, leadSuccess: leadSuccess });
})(window, document);
(function (window, document) {
"use strict";
if (window.CDLAttribution) return;
const ATTRIBUTION_KEY = "cdl.attribution.session.v1";
const ATTRIBUTION_TTL_MS = 24 * 60 * 60 * 1000;
const ATTRIBUTION_TOUCHES = Object.freeze(["first", "last", "last_non_direct"]);
const ATTRIBUTION_FIELDS = Object.freeze({
analytics: Object.freeze(["original_referrer","landing_page","utm_source","utm_medium","utm_campaign","utm_term",
"utm_content","utm_id","traffic_source","traffic_medium","traffic_channel"]),
marketing: Object.freeze(["gclid","gbraid","wbraid","fbclid","ttclid","msclkid","li_fat_id"])
});
const ATTRIBUTION_CAMPAIGN = Object.freeze([...ATTRIBUTION_FIELDS.analytics.slice(2), ...ATTRIBUTION_FIELDS.marketing]);
const ATTRIBUTION_KINDS = Object.freeze(Object.keys(ATTRIBUTION_FIELDS));
let attributionMemory = null; // cópia em texto para quando o sessionStorage não está disponível
let attributionReadable = true;
let attributionSynced = false; // este documento já conferiu o consentimento
let consentForeign = false; // a última mudança veio de outra aba ou documento
let arrivalAt = Date.now();
const documentAt = arrivalAt;
let restoredAt = 0; // última volta deste documento pelo cache de navegação
function storedConsent() {
const memory = window.CDLConsent?.get?.();
let record = null;
try {
const raw = window.localStorage.getItem("cdl.consent.v3");
try {
const saved = JSON.parse(raw);
if (saved?.version === 3 && Number.isSafeInteger(saved.savedAt) && saved.expiresAt > Date.now()) record = saved;
} catch (_) {}
} catch (_) { record = memory && restoredAt ? null : memory; }
if (memory && memory.savedAt >= Math.max(documentAt, restoredAt) && memory.savedAt > (record?.savedAt || 0)) record = memory;
if (!record) return record;
let lock = null;
try { lock = JSON.parse(window.sessionStorage.getItem("cdl.consent.v3.revoked")); } catch (_) {}
return Number.isSafeInteger(lock?.at) && record.savedAt <= lock.at ? {savedAt: lock.at, originNotice: record.originNotice,
analytics: record.analytics === true && lock.analytics === true,
marketing: record.marketing === true && lock.marketing === true} : record;
}
function consentAllows(kind) {
if (window.CDLConsent?.allowed(kind) !== true) return false;
const record = storedConsent();
return record?.[kind] === true && record.originNotice === 1;
}
function attributionPath(path) {
return /^\/(?:[a-z0-9_-]+(?:\/[a-z0-9_-]+)*\/?)?$/.test(path) && !/\d{10,}/.test(path) ? path : "";
}
function attributionValue(key, raw) {
const value = typeof raw === "string" ? raw : "";
if (!value) return "";
if (ATTRIBUTION_FIELDS.marketing.includes(key)) return /^[A-Za-z0-9_.~-]{1,500}$/.test(value) ? value : "";
if (key === "original_referrer") return /^https?:\/\/[A-Za-z0-9.-]{1,253}(?::\d{1,5})?$/.test(value) ? value : "";
if (key === "landing_page") {
const origin = window.location.origin;
return value.startsWith(origin + "/") && attributionPath(value.slice(origin.length)) ? value : "";
}
return /^[\p{L}\p{N} _.-]{1,120}$/u.test(value) &&
(!/^[\d .-]+$/.test(value) || value.length < 10 || key === "utm_id") ? value : "";
}
function readArrival(kinds) {
const params = new URLSearchParams(window.location.search);
const param = key => params.getAll(key).length === 1 ? params.get(key) : "";
let ref = null;
try { if (document.referrer) ref = new URL(document.referrer); } catch (_) {}
const raw = {
original_referrer: ref && /^https?:$/.test(ref.protocol) ? ref.origin : "",
landing_page: window.location.origin + window.location.pathname,
traffic_source: param("traffic_source") || param("utm_source"),
traffic_medium: param("traffic_medium") || param("utm_medium")
};
const value = key => attributionValue(key, key in raw ? raw[key] : param(key));
const arrival = {
internal: !!ref && (ref.origin === window.location.origin || /(?:^|\.)caminhosdalapategra\.com\.br$/.test(ref.hostname)),
direct: !document.referrer && !ATTRIBUTION_CAMPAIGN.some(key => params.has(key)),
analytics: {}, marketing: {}
};
for (const kind of kinds) for (const key of ATTRIBUTION_FIELDS[kind]) {
const found = value(key);
if (found) arrival[kind][key] = found;
}
return arrival;
}
function loadAttribution() {
let text = null, state = null;
try { text = window.sessionStorage.getItem(ATTRIBUTION_KEY); attributionReadable = true; }
catch (_) { attributionReadable = false; }
try { state = JSON.parse(text || attributionMemory || "null"); } catch (_) {}
if (!state || state.v !== 1) return null;
const flags = source => ({analytics: source?.analytics === true, marketing: source?.marketing === true});
const expires = Number.isSafeInteger(state.expires_at) ? state.expires_at : 0;
const now = Date.now(), alive = expires > now && expires <= now + ATTRIBUTION_TTL_MS;
const clean = {v: 1, expires_at: expires, consent_at: Number.isSafeInteger(state.consent_at) ? state.consent_at : 0,
on_last: alive && state.on_last === true, granted: flags(state.granted), blocked: flags(state.blocked)};
for (const name of ATTRIBUTION_TOUCHES) {
const touch = alive ? state[name] : null;
clean[name] = null;
if (!touch || !Number.isSafeInteger(touch.at)) continue;
clean[name] = {at: touch.at, direct: touch.direct === true, analytics: {}, marketing: {}};
for (const kind of ATTRIBUTION_KINDS) for (const key of ATTRIBUTION_FIELDS[kind]) {
const found = attributionValue(key, touch[kind]?.[key]);
if (found) clean[name][kind][key] = found;
}
}
return clean;
}
function saveAttribution(state) {
attributionMemory = JSON.stringify(state);
if (!attributionReadable) return;
try { window.sessionStorage.setItem(ATTRIBUTION_KEY, attributionMemory); }
catch (_) { try { window.sessionStorage.removeItem(ATTRIBUTION_KEY); } catch (_) {} }
}
function syncAttribution() {
const allowed = consentAllows;
let state = loadAttribution();
if (!state) {
if (!ATTRIBUTION_KINDS.some(allowed)) return null;
state = {v: 1, expires_at: 0, consent_at: 0, on_last: false, granted: {}, blocked: {}, first: null, last: null, last_non_direct: null};
}
const touches = () => ATTRIBUTION_TOUCHES.map(name => state[name]).filter(Boolean);
const inMemory = window.CDLConsent?.get?.()?.savedAt || 0;
const consentAt = storedConsent()?.savedAt || inMemory;
const unseen = state.consent_at > 0 && state.consent_at !== consentAt &&
(!attributionSynced || consentForeign || inMemory !== consentAt);
attributionSynced = true;
consentForeign = false;
state.consent_at = consentAt;
for (const kind of ATTRIBUTION_KINDS) {
if (state.granted[kind] && (unseen || !allowed(kind))) state.blocked[kind] = true;
state.granted[kind] = allowed(kind);
if (!allowed(kind) || state.blocked[kind]) for (const touch of touches()) touch[kind] = {};
}
const usable = ATTRIBUTION_KINDS.filter(kind => state.granted[kind] && !state.blocked[kind]);
if (!usable.length) {
for (const name of ATTRIBUTION_TOUCHES) state[name] = null;
state.expires_at = 0;
} else if (Date.now() - arrivalAt < ATTRIBUTION_TTL_MS) observeArrival(state, usable, touches);
state.on_last = !!state.last && state.last.at === arrivalAt;
saveAttribution(state);
return state;
}
function observeArrival(state, usable, touches) {
const arrival = readArrival(usable);
if (arrival.internal) return;
const type = window.performance?.getEntriesByType?.("navigation")?.[0]?.type;
const repeated = type === "reload" || type === "back_forward";
if (type === "reload" && state.on_last && state.last && arrival.analytics.landing_page &&
JSON.stringify(arrival.analytics) === JSON.stringify(state.last.analytics)) arrivalAt = state.last.at;
const known = touches().filter(touch => touch.at === arrivalAt);
for (const touch of known) for (const kind of usable)
if (!Object.keys(touch[kind]).length) touch[kind] = {...arrival[kind]};
if (known.length || (repeated && state.expires_at) || (state.last && arrivalAt < state.last.at)) return;
const touch = {at: arrivalAt, direct: arrival.direct, analytics: arrival.analytics, marketing: arrival.marketing};
if (!state.first) { state.first = touch; state.expires_at = arrivalAt + ATTRIBUTION_TTL_MS; }
state.last = touch;
if (!touch.direct) state.last_non_direct = touch;
}
function acquisitionForCrm() {
try {
const state = syncAttribution();
const touch = state && (state.last_non_direct || state.last);
return {...touch?.analytics, ...touch?.marketing, blocked: state?.blocked.marketing === true};
} catch (_) { return {}; }
}
function fields(ctx) {
const out = [];
const put = (key, value) => { if (value) out.push([key, value]); };
try {
put("conversion_page", attributionPath(window.location.pathname));
const c = ctx || {};
put("project_name", c.project);
put("form_placement", c.placement);
put("intent_type", c.intent);
if ((window.CDL_CONFIG || {}).textoLivre) put("texto-livre", [c.motivo || c.intent, c.project].filter(Boolean).join(" | "));
const analytics = consentAllows("analytics"), marketing = consentAllows("marketing");
const acquisition = acquisitionForCrm(); // antes da saída: sem consentimento, também apaga o que restou
if (!analytics && !marketing) return out;
if (analytics) {
const id = window.crypto?.randomUUID?.();
put("mnt-event-id", id); // nome do campo no catálogo da Greenn; o prefixo é histórico e comum aos dois sites
put("event_id", id);
}
const gaCookie = "_ga_" + String(window.CDL_CONFIG?.ga4Id || "").replace(/^G-/, "");
const cookies = new Map();
try {
for (const pair of document.cookie.split(/;\s*/)) {
const i = pair.indexOf("="), name = pair.slice(0, i);
if ((analytics && (name === "_ga" || name === gaCookie)) ||
(marketing && ["_fbc", "_fbp", "_ttp"].includes(name))) cookies.set(name, pair.slice(i + 1));
}
} catch (_) { /* Cookies bloqueados: vale a origem da URL. */ }
if (analytics) {
for (const key of ATTRIBUTION_FIELDS.analytics) put(key, acquisition[key]);
const client = /^GA\d+\.\d+\.(\d+\.\d+)$/.exec(cookies.get("_ga") || "");
if (client) put("ga_client_id", client[1]);
const ga = cookies.get(gaCookie) || "";
const old = /^GS1\.\d+\.(\d+)\.(\d+)(?:\.|$)/.exec(ga);
const parts = /^GS2\.\d+\./.test(ga) ? ga.split(".").slice(2).join(".").split("$") : [];
put("ga_session_id", old?.[1] || parts.find(s => /^s\d+$/.test(s))?.slice(1));
put("ga_session_number", old?.[2] || parts.find(s => /^o\d+$/.test(s))?.slice(1));
}
if (marketing) {
for (const key of ATTRIBUTION_FIELDS.marketing) put(key, acquisition[key]);
for (const key of ["fbc", "fbp"]) {
const value = key === "fbc" && acquisition.blocked ? "" : cookies.get("_" + key);
if (value && /^fb\.\d\.\d{10,13}\.[A-Za-z0-9_-]{1,500}$/.test(value)) put(key, value);
}
const ttp = cookies.get("_ttp");
if (ttp && /^[A-Za-z0-9_.~-]{1,500}$/.test(ttp)) put("ttp", ttp);
}
} catch (_) { /* Metadado opcional nunca impede o cadastro. */ }
return out;
}
try { syncAttribution(); } catch (_) {}
document.addEventListener("cdl:consent-changed", () => { try { syncAttribution(); } catch (_) {} });
window.addEventListener?.("storage", event => { if (event.key === null || event.key === "cdl.consent.v3") consentForeign = true; }, true);
window.addEventListener?.("pageshow", event => { try { if (event.persisted) { restoredAt = Date.now(); syncAttribution(); } } catch (_) {} }, true); // captura: roda antes do consent.js, que pode interromper o aviso
window.CDLAttribution = Object.freeze({ fields });
})(window, document);
(function (w) {
"use strict";
const RESF_PHONE_DATA = {"BR":["55","[1-467]\\d{9,10}|55[0-46-9]\\d{8}|[34]\\d{7}|55\\d{7,8}|(?:5[0-46-9]|[89]\\d)\\d{7,9}","(?:0|90)(?:(1[245]|2[1-35]|31|4[13]|[56]5|99)(\\d{10,11}))?","$2"],"AR":["54","(?:11|[89]\\d\\d)\\d{8}|[2368]\\d{9}","0?(?:(11|2(?:2(?:02?|[13]|2[13-79]|4[1-6]|5[2457]|6[124-8]|7[1-4]|8[13-6]|9[1267])|3(?:02?|1[467]|2[03-6]|3[13-8]|[49][2-6]|5[2-8]|[67])|4(?:7[3-578]|9)|6(?:[0136]|2[24-6]|4[6-8]?|5[15-8])|80|9(?:0[1-3]|[19]|2\\d|3[1-6]|4[02568]?|5[2-4]|6[2-46]|72?|8[23]?))|3(?:3(?:2[79]|6|8[2578])|4(?:0[0-24-9]|[12]|3[5-8]?|4[24-7]|5[4-68]?|6[02-9]|7[126]|8[2379]?|9[1-36-8])|5(?:1|2[1245]|3[237]?|4[1-46-9]|6[2-4]|7[1-6]|8[2-5]?)|6[24]|7(?:[069]|1[1568]|2[15]|3[145]|4[13]|5[14-8]|7[2-57]|8[126])|8(?:[01]|2[15-7]|3[2578]?|4[13-6]|5[4-8]?|6[1-357-9]|7[36-8]?|8[5-8]?|9[124])))15)?","9$1"],"UY":["598","0004\\d{2,9}|[1249]\\d{7}|2\\d{3,4}|(?:[49]\\d|80)\\d{5}","0",""],"PY":["595","[36-8]\\d{5,8}|4\\d{6,8}|59\\d{6}|9\\d{5,10}|(?:2\\d|5[0-8])\\d{6,7}","0",""],"CL":["56","12300\\d{6}|6\\d{9,10}|[2-9]\\d{8}","",""],"CO":["57","(?:46|60\\d\\d)\\d{6}|(?:1\\d|[39])\\d{9}","0([3579]|4(?:[14]4|56))?",""],"PE":["51","(?:[14-8]|9\\d)\\d{7}","0",""],"MX":["52","[2-9]\\d{9}","",""],"US":["1","[2-9]\\d{9}|3\\d{6}","1",""],"CA":["1","[2-9]\\d{9}|3\\d{6}","1",""],"PT":["351","1693\\d{5}|(?:[26-9]\\d|30)\\d{7}","",""],"ES":["34","400\\d{6}|(?:51|[6-9]\\d)\\d{7}","",""],"FR":["33","[1-9]\\d{8}","0",""],"IT":["39","0\\d{5,11}|1\\d{8,10}|3(?:[0-8]\\d{7,10}|9\\d{7,8})|(?:43|55|70)\\d{8}|8\\d{5}(?:\\d{2,4})?","",""],"DE":["49","[2579]\\d{5,14}|49(?:[34]0|69|8\\d)\\d\\d?|49(?:37|49|60|7[089]|9\\d)\\d{1,3}|49(?:2[024-9]|3[2-689]|7[1-7])\\d{1,8}|(?:1|[368]\\d|4[0-8])\\d{3,13}|49(?:[015]\\d|2[13]|31|[46][1-8])\\d{1,9}","0",""],"GB":["44","[1-357-9]\\d{9}|[18]\\d{8}|8\\d{6}","0|180020",""],"IE":["353","(?:1\\d|[2569])\\d{6,8}|4\\d{6,9}|7\\d{8}|8\\d{8,9}","0",""],"CH":["41","8\\d{11}|[2-9]\\d{8}","0",""],"NL":["31","(?:[124-7]\\d\\d|3(?:[02-9]\\d|1[0-8]))\\d{6}|8\\d{6,9}|9\\d{6,10}|1\\d{4,5}","0",""],"BE":["32","4\\d{8}|[1-9]\\d{7}","0",""],"AE":["971","(?:[4-7]\\d|9[0-689])\\d{7}|800\\d{2,9}|[2-4679]\\d{7}","0",""],"IL":["972","1\\d{6}(?:\\d{3,5})?|[57]\\d{8}|[1-489]\\d{7}","0",""],"JP":["81","00[1-9]\\d{6,14}|[25-9]\\d{9}|(?:00|[1-9]\\d\\d)\\d{6}","(000[2569]\\d{4,6})$|(?:(?:003768)0?)|0","$1"],"KR":["82","00[1-9]\\d{8,11}|(?:[12]|5\\d{3})\\d{7}|[13-6]\\d{9}|(?:[1-6]\\d|80)\\d{7}|[3-6]\\d{4,5}|(?:00|7)0\\d{8}","0(8(?:[1-46-8]|5\\d\\d))?",""],"CN":["86","(?:(?:1[03-689]|2\\d)\\d\\d|6)\\d{8}|1\\d{10}|[126]\\d{6}(?:\\d(?:\\d{2})?)?|86\\d{5,6}|(?:[3-579]\\d|8[0-57-9])\\d{5,9}","(1(?:[12]\\d|79)\\d\\d)|0",""],"AU":["61","1(?:[0-79]\\d{7}(?:\\d(?:\\d{2})?)?|8[0-24-9]\\d{7})|[2-478]\\d{8}|1\\d{4,7}","(183[12])|0",""],"NZ":["64","11\\d{8,12}|[29]\\d{7,9}|(?:[34]\\d|6[0-35-9])\\d{6}|50\\d{5}(?:\\d{2,3})?|7\\d{7,8}|8\\d{4,9}","0",""],"ZA":["27","[1-79]\\d{8}|8\\d{4,9}","0",""]};
const RESF_INTERNATIONAL_DDI = ["247","376","971","93","1","355","374","244","54","43","61","297","358","994","387","880","32","226","359","973","257","229","590","673","591","599","55","975","267","375","501","243","236","242","41","225","682","56","237","86","57","506","53","238","357","420","49","253","45","213","593","372","20","212","291","34","251","679","500","691","298","33","241","44","995","594","233","350","299","220","224","240","30","502","245","592","852","504","385","509","36","62","353","972","91","246","964","98","354","39","962","81","254","996","855","686","269","850","82","965","7","856","961","423","94","231","266","370","352","371","218","377","373","382","261","692","389","223","95","976","853","596","222","356","230","960","265","52","60","258","264","687","227","672","234","505","31","47","977","674","683","64","968","507","51","689","675","63","92","48","508","970","351","680","595","974","262","40","381","250","966","677","248","249","46","65","290","386","421","232","378","221","252","597","211","239","503","963","268","235","228","66","992","690","670","993","216","676","90","688","886","255","380","256","598","998","58","84","678","681","685","383","967","27","260","263","800","808","870","878","881","882","883","888","979"];
function normalizePhone(rawValue,iso,data){
const raw=String(rawValue||"").trim();
if(!raw||!/^\+?[\d\s().-]+$/.test(raw))return "";
const digits=raw.replace(/\D/g,"");
const explicit=raw.startsWith("+")||raw.startsWith("00");
const full=raw.startsWith("00")?digits.slice(2):digits;
const valid=(n,region,record)=>!!n&&n.length+record[0].length<=15&&n.length+record[0].length>=7&&(!(region==="BR")||[10,11].includes(n.length))&&(!["US","CA"].includes(region)||n.length===10)&&new RegExp("^(?:"+record[1]+")$").test(n);
if(explicit){
if(!/^[1-9]\d{6,14}$/.test(full))return "";
if(iso==="OTHER")return RESF_INTERNATIONAL_DDI.some(ddi=>full.startsWith(ddi)&&full.length-ddi.length>=4)?"+"+full:"";
const rec=data[iso];return rec&&full.startsWith(rec[0])&&valid(full.slice(rec[0].length),iso,rec)?"+"+full:"";
}
if(iso==="OTHER"||!data[iso])return "";
const rec=data[iso];if(valid(digits,iso,rec))return "+"+rec[0]+digits;
if(rec[2]){
const re=new RegExp("^(?:"+rec[2]+")"),match=digits.match(re);
if(match&&match[0].length){
const transformed=rec[3]&&match.slice(1).some(Boolean)?digits.replace(re,rec[3]):digits.slice(match[0].length);
if(valid(transformed,iso,rec))return "+"+rec[0]+transformed;
}
}
return "";
}
function normalizeE164(rawValue, iso) { return normalizePhone(rawValue, iso, RESF_PHONE_DATA); }
function formatBrazil(raw) {
var v = String(raw || "").replace(/\D/g, "");
if (v.length > 11) return raw;
if (v.length <= 2) return v;
if (v.length <= 6) return "(" + v.slice(0, 2) + ") " + v.slice(2);
if (v.length <= 10) return "(" + v.slice(0, 2) + ") " + v.slice(2, 6) + "-" + v.slice(6);
return "(" + v.slice(0, 2) + ") " + v.slice(2, 7) + "-" + v.slice(7);
}
w.CDLPhone = Object.freeze({ normalizeE164: normalizeE164, formatBrazil: formatBrazil, data: RESF_PHONE_DATA });
})(window);
(function (w) {
"use strict";
var CONTRACT = Object.freeze({
provider: "greenn", tenantId: "313", formId: "46",
endpoint: "https://back.gdigital.com.br/form/register",
fields: Object.freeze(["nome", "email", "telefone"].concat(((w.CDL_CONFIG || {}).rendas || []).length ? ["renda"] : [])),
projects: Object.freeze(Object.assign({}, (w.CDL_CONFIG || {}).projects, { indeciso: "Ainda não decidi" })),
rendas: Object.freeze(((w.CDL_CONFIG || {}).rendas || []).slice()),
undecided: "indeciso",
extra: Object.freeze(["project_name", "form_placement", "intent_type", "texto-livre", "mnt-event-id", "event_id", "conversion_page",
"original_referrer", "landing_page", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id",
"traffic_source", "traffic_medium", "traffic_channel", "ga_client_id", "ga_session_id", "ga_session_number",
"gclid", "gbraid", "wbraid", "fbclid", "ttclid", "msclkid", "li_fat_id", "fbc", "fbp", "ttp"])
});
var EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
var E164_RE = /^\+[1-9]\d{6,14}$/;
function build(input) {
var i = input || {}, errors = [], e = [];
var nome = String(i.nome == null ? "" : i.nome).trim();
var email = String(i.email == null ? "" : i.email).trim();
var tel = String(i.telefone == null ? "" : i.telefone).trim();
var renda = String(i.renda == null ? "" : i.renda).trim();
var proj = String(i.projeto == null ? "" : i.projeto).trim();
if (nome.length < 2) errors.push("nome");
if (!EMAIL_RE.test(email)) errors.push("email");
if (!E164_RE.test(tel)) errors.push("telefone");
if (CONTRACT.rendas.length && CONTRACT.rendas.indexOf(renda) === -1) errors.push("renda");
if (!proj || !Object.prototype.hasOwnProperty.call(CONTRACT.projects, proj)) errors.push("projeto");
if (errors.length) return { ok: false, errors: errors, entries: [] };
e.push(["tenant_id", CONTRACT.tenantId], ["form_id", CONTRACT.formId], ["nome", nome], ["email", email], ["telefone", tel]);
if (CONTRACT.rendas.length) e.push(["renda", renda]);
return { ok: true, errors: [], entries: e };
}
function validateAck(body, res, sent) {
var l = body && body.lead;
if (!l || typeof l !== "object" || Array.isArray(l) || !sent || !res || res.status !== 200) return false;
if (!Number.isSafeInteger(l.id) || l.id <= 0 || l.register_form !== 46 || l.status !== "active") return false;
if (typeof l.origin !== "string" || !l.origin.trim()) return false;
if (typeof l.name !== "string" || typeof l.email !== "string" || typeof l.phone !== "string") return false;
var name = function (x) { return String(x).normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase(); };
var email = function (x) { return String(x).trim().toLowerCase(); };
var phone = function (x) { return /^\+[\d\s().-]+$/.test(x) ? "+" + x.replace(/\D/g, "") : ""; };
return name(l.name) === name(sent.nome) && email(l.email) === email(sent.email) &&
E164_RE.test(phone(l.phone)) && phone(l.phone) === sent.telefone;
}
function create(opts) {
var o = opts || {}, busy = false;
var timeoutMs = o.timeoutMs || 15000;
function send(input, extra) {
if (o.endpoint !== CONTRACT.endpoint) return Promise.resolve({ state: "disabled" });
if (busy) return Promise.resolve({ state: "busy" });
var b = build(input);
if (!b.ok) return Promise.resolve({ state: "invalid_input", fields: b.errors });
var FD = o.FormDataCtor || w.FormData, AC = o.AbortControllerCtor || w.AbortController, doFetch = o.fetchImpl || w.fetch.bind(w);
var fd = new FD(), sent = {};
b.entries.forEach(function (x) { fd.append(x[0], x[1]); sent[x[0]] = x[1]; });
Object.freeze(sent);
var seen = {};
(Array.isArray(extra) ? extra : []).forEach(function (x) {
if (!Array.isArray(x) || CONTRACT.extra.indexOf(x[0]) === -1 || seen[x[0]]) return;
if (typeof x[1] !== "string" || !x[1] || x[1].length > 1000) return;
seen[x[0]] = true; fd.append(x[0], x[1]);
});
var ctl = AC ? new AC() : null, timer = null, timedOut = false;
if (ctl) timer = setTimeout(function () { timedOut = true; ctl.abort(); }, timeoutMs);
busy = true;
var init = { method: "POST", body: fd, mode: "cors", credentials: "omit", cache: "no-store" };
if (ctl) init.signal = ctl.signal;
return Promise.resolve().then(function () { return doFetch(CONTRACT.endpoint, init); }).then(function (res) {
if (!res || !res.ok) return { state: "error_http", status: res ? res.status : 0 };
if (typeof o.ackValidator !== "function") return { state: "unconfirmed", reason: "ack_unavailable", status: res.status };
return Promise.resolve().then(function () { return res.json(); }).then(function (body) {
return o.ackValidator(body, res, sent) === true ? { state: "confirmed", status: res.status } : { state: "unconfirmed", reason: "ack_invalid", status: res.status };
}).catch(function () { return { state: "unconfirmed", reason: "ack_unreadable", status: res.status }; });
}, function () {
return { state: timedOut ? "timeout" : "error_network" };
}).then(function (r) { busy = false; if (timer) clearTimeout(timer); return r; });
}
return { send: send, isBusy: function () { return busy; } };
}
w.CDLForm46 = Object.freeze({ contract: CONTRACT, build: build, create: create, validateAck: validateAck });
})(typeof window !== "undefined" ? window : globalThis);
(function (w, d) {
"use strict";
var C = w.CDL_CONFIG || {}, F = C.form || {}, M = F.msgs || {};
var REQUIRED = { nome: true, email: true, telefone: true, projeto: true, renda: !!(C.rendas && C.rendas.length) };
var PAGE = d.documentElement.getAttribute("data-nome") || "Caminhos da Lapa";
var THANKS = C.obrigado || "/obrigado/";
function arm(f) {
var fs = f.querySelector("[data-cdl-lead-fs]"), b = f.querySelector('button[type="submit"]'), l = f.querySelector(".form-wa");
f.removeAttribute("data-cdl-closed");
if (fs) fs.disabled = false;
if (b) b.disabled = false;
if (l) l.hidden = true;
}
function closed(f) {
try {
var fs = f.querySelector("[data-cdl-lead-fs]"), b = f.querySelector('button[type="submit"]');
f.setAttribute("data-cdl-closed", "1");
if (fs) fs.disabled = true;
if (b) b.disabled = true;
var m = f.querySelector(".form-msg"), l = f.querySelector(".form-wa");
if (m) { m.textContent = M.err || ""; m.className = "form-msg err"; }
if (l) { var t = String(M.waForm || "").replace("{project}", PAGE); l.href = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(t); l.hidden = false; }
} catch (e) {}
}
function init() {
var f = d.getElementById("cdl-lead-form");
if (!f || f.getAttribute("data-cdl-bound")) return;
f.setAttribute("data-cdl-bound", "1");
try {
if (!w.CDLForm46 || !w.CDLPhone) throw new Error("dependencias");
bind(f);
arm(f);
} catch (e) { closed(f); }
}
function bind(f) {
var $ = function (n) { return f.elements[n]; };
var msg = f.querySelector(".form-msg"), btn = f.querySelector('button[type="submit"]'), waLink = f.querySelector(".form-wa");
var country = $("pais"), phone = $("telefone_display"), locked = false, sending = false;
var endpoint = Array.isArray(C.hosts) && C.hosts.indexOf(w.location.hostname) !== -1 ? C.leadEndpoint : "";
var adapter = w.CDLForm46 ? w.CDLForm46.create({ endpoint: endpoint, ackValidator: typeof w.CDLLeadAck === "function" ? w.CDLLeadAck : w.CDLForm46.validateAck }) : null;
var idleLabel = btn ? btn.textContent : "";
var updRevision=0;
d.addEventListener('cdl:consent-changed',function(){if(!w.CDLConsent?.allowed('upd') || !w.CDLUPD || !w.CDLUPD.allowed())updRevision++;});
function say(t, cls) { msg.textContent = t || ""; msg.className = "form-msg " + (cls || ""); }
function projName(slug) {
var C = w.CDLForm46 && w.CDLForm46.contract;
if (!C || !slug || slug === C.undecided || !Object.prototype.hasOwnProperty.call(C.projects, slug)) return "";
return C.projects[slug];
}
function waHref() {
var sel = $("project"), p = projName(sel && sel.value) || "";
var text = String(M.waForm || "").replace("{project}", p || PAGE);
return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text);
}
function showWa() { if (!waLink) return; waLink.href = waHref(); var sel = $("project"); waLink.setAttribute("data-project", projName(sel && sel.value) || "hub"); waLink.hidden = false; }
function setBusy(b) { sending = b; if (btn) { btn.disabled = b || locked; btn.textContent = b ? (M.sending || "…") : idleLabel; } }
function lock() { locked = true; if (btn) btn.disabled = true; }
function bad(el) { if (el) el.setAttribute("aria-invalid", "true"); }
function syncCountry() {
var c = country.value;
phone.placeholder = c === "BR" ? "(11) 99999-9999" : c === "OTHER" ? "+ 86 138 0000 0000" : (F.phoneLocal || "");
phone.setAttribute("autocomplete", c === "OTHER" ? "tel" : "tel-national");
}
country.addEventListener("change", syncCountry);
phone.addEventListener("input", function () {
var raw = String(phone.value || "").trim(), P = w.CDLPhone;
if (!P) return;
if (raw.charAt(0) === "+" || raw.slice(0, 2) === "00") {
var full = raw.replace(/\D/g, "").slice(raw.slice(0, 2) === "00" ? 2 : 0), sel = P.data[country.value];
if (country.value !== "OTHER" && (!sel || full.indexOf(sel[0]) !== 0)) {
var hits = Object.keys(P.data).filter(function (k) { return /^[A-Z]{2}$/.test(k) && full.indexOf(P.data[k][0]) === 0 && P.normalizeE164(raw, k); });
if (hits.length === 1) country.value = hits[0]; else if (P.normalizeE164(raw, "OTHER")) country.value = "OTHER";
syncCountry();
}
return;
}
if (country.value === "BR" && /^[\d\s().-]+$/.test(raw) && raw.charAt(0) !== "0" && raw.replace(/\D/g, "").length <= 11) phone.value = P.formatBrazil(raw);
});
function collect() {
var pr = $("project");
return { nome: $("nome").value, email: $("email").value, renda: $("renda") ? $("renda").value : "", projeto: pr ? pr.value : "" };
}
function validate() {
var d0 = collect(), errs = [], P = w.CDLPhone;
Array.prototype.forEach.call(f.querySelectorAll("[aria-invalid]"), function (e) { e.removeAttribute("aria-invalid"); });
if (REQUIRED.nome && d0.nome.trim().length < 2) { errs.push(M.name); bad($("nome")); }
var ev = d0.email.trim();
if ((REQUIRED.email && !ev) || (ev && !$("email").validity.valid)) { errs.push(M.email); bad($("email")); }
var tel = P ? P.normalizeE164(phone.value, country.value) : "";
if (!tel) { errs.push(country.value === "BR" ? M.phoneBr : country.value === "OTHER" ? M.phoneOther : M.phoneCountry); bad(phone); }
var C = w.CDLForm46 && w.CDLForm46.contract;
if (REQUIRED.projeto && (!d0.projeto || !C || !Object.prototype.hasOwnProperty.call(C.projects, d0.projeto))) { errs.push(M.project); bad($("project")); }
if (REQUIRED.renda && (!C || C.rendas.indexOf(d0.renda) === -1)) { errs.push(M.renda); bad($("renda")); }
d0.telefone = tel;
return { errs: errs, data: d0 };
}
f.addEventListener("submit", function (e) {
e.preventDefault();
if (f.getAttribute("data-cdl-closed") || sending || locked) return;
say("");
if (waLink) waLink.hidden = true;
var hp = $("website");
if (hp && hp.value) { say(M.err, "err"); return; }
var v = validate();
if (v.errs.length) { say(v.errs[0], "err"); var first = f.querySelector('[aria-invalid="true"]'); if (first && first.focus) first.focus(); return; }
if (!adapter || endpoint !== w.CDLForm46.contract.endpoint) {
say(M.fallback, "ok"); showWa(); return;
}
var de = d.documentElement.dataset || {};
var snap = Object.freeze({
project: v.data.projeto === (w.CDLForm46.contract.undecided) ? "" : v.data.projeto,
page_identity: String(de.cdlPageIdentity || "cdl_hub"), product_identity: String(de.cdlProductIdentity || "cdl_portfolio"),
lang: d.documentElement.lang === "zh-Hans" ? "zh-Hans" : "pt-BR"
});
var updAtSubmit = !!(w.CDLConsent?.allowed('upd') && w.CDLUPD && w.CDLUPD.allowed()), updAtRevision = updRevision;
if (w.CDLUPD) w.CDLUPD.clear();
var ms = $("motivo"), mo = ms && ms.options && ms.options[ms.selectedIndex], motivo = mo && mo.value ? [mo.value, mo.text] : ["", ""];
setBusy(true); say(M.sending);
var origin = w.CDLAttribution ? w.CDLAttribution.fields({ project: projName(v.data.projeto) || PAGE, placement: C.placementForm || "form_46", intent: motivo[0] || f.getAttribute("data-nota") || "contact", motivo: motivo[1] }) : [];
adapter.send(v.data, origin).then(async function (r) {
setBusy(false);
if (r.state === "confirmed") {
var updAccepted = !!(updAtSubmit && updRevision === updAtRevision && w.CDLConsent?.allowed('upd') && w.CDLUPD.allowed());
lock(); f.reset(); syncCountry();
var fs = f.querySelector("[data-cdl-lead-fs]");
if (fs) fs.disabled = true;
say(M.ok, "ok");
var wrote = false;
try { wrote = !!(w.CDLLeadMarker && w.CDLLeadMarker.write(snap) === true); } catch (e2) {}
if (wrote) {
try {
var binding = w.CDLLeadMarker.takeWrittenBinding(snap);
if (binding && w.CDLUPD && updAccepted) await w.CDLUPD.stage({ack:true,binding:binding,email:v.data.email,phone:v.data.telefone,consentAtSubmit:true});
if (w.CDLGW && updAccepted) await w.CDLGW.stage({ack:true,email:v.data.email,phone:v.data.telefone,consentAtSubmit:true});
} catch (_) {}
w.location.assign(THANKS);
} else if (w.CDLUPD) w.CDLUPD.clear();
} else if (r.state === "unconfirmed") {
lock(); say(M.unconfirmed, "ok"); showWa();
} else if (r.state === "timeout") { say(M.timeout, "err"); showWa(); }
else if (r.state === "error_network") { say(M.errNet, "err"); showWa(); }
else { say(M.err, "err"); showWa(); }
});
});
d.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a[data-nota]"); if (a) f.setAttribute("data-nota", a.getAttribute("data-nota")); });
syncCountry();
}
if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init, { once: true }); else init();
})(window, document);
(function (w, d) {
"use strict";
var root = d.querySelector("[data-cdl-thanks]");
if (!root || w.__cdlThanksDone) return;
w.__cdlThanksDone = true;
var snap = w.CDLLeadMarker ? w.CDLLeadMarker.consume() : null;
if (!snap) { if (w.CDLUPD) w.CDLUPD.clear(); return; }
var zh = snap.lang === "zh-Hans";
d.documentElement.lang = zh ? "zh-Hans" : "pt-BR";
Array.prototype.forEach.call(root.querySelectorAll(".thanks-pt"), function (e) { e.hidden = zh; });
Array.prototype.forEach.call(root.querySelectorAll(".thanks-zh"), function (e) { e.hidden = !zh; });
Array.prototype.forEach.call(root.querySelectorAll("[data-thanks-ok]"), function (e) { e.hidden = false; });
Array.prototype.forEach.call(root.querySelectorAll("[data-thanks-neutral]"), function (e) { e.hidden = true; });
if (w.CDLMeasure && w.CDLConsent && w.CDLConsent.allowed("analytics")) { if (!w.CDLMeasure.leadSuccess(snap) && w.CDLUPD) w.CDLUPD.clear(); }
else if (w.CDLUPD) w.CDLUPD.clear();
})(window, document);
(function (w, d) {
"use strict";
var C = w.CDL_CONFIG || {};
function alt() { return d.documentElement.lang === "zh-Hans" && !!C.waGateAlt; }
function g() { return alt() ? C.waGateAlt : (C.waGate || {}); }
function m() { return (alt() ? C.formAlt && C.formAlt.msgs : C.form && C.form.msgs) || {}; }
var KEY = "cdl.wa.handoff.v1", TTL = 10 * 60 * 1000, THANKS = C.obrigado || "/obrigado/", FLUSH_MS = 1500;
var WA_RE = /^https:\/\/(?:wa\.me|api\.whatsapp\.com)\//;
var modal = null, opener = null, sending = false, locked = false, hidden = [];
function store() { try { return w.sessionStorage || null; } catch (e) { return null; } }
function say(t, cls) { var m = modal && modal.querySelector("[data-wag-msg]"); if (m) { m.textContent = t || ""; m.className = "form-msg " + (cls || ""); } }
function zh() { return d.documentElement.lang === "zh-Hans"; }
function neutralize(a) {
var h = a.getAttribute("href");
if (WA_RE.test(String(h || ""))) { a.setAttribute("data-cdl-wa-href", h); a.setAttribute("href", "#whatsapp"); }
if (a.hasAttribute("data-cdl-wa-href")) {
a.setAttribute("data-cdl-wa-gate", "1"); a.setAttribute("aria-haspopup", "dialog"); a.removeAttribute("target");
}
}
function scan(root) {
if (!root || !root.querySelectorAll) return;
if (root.matches && root.matches("a[href]")) neutralize(root);
Array.prototype.forEach.call(root.querySelectorAll("a[href]"), neutralize);
}
scan(d);
try {
new MutationObserver(function (list) {
list.forEach(function (r) {
if (r.type === "attributes") neutralize(r.target);
else Array.prototype.forEach.call(r.addedNodes, function (n) { if (n.nodeType === 1) scan(n); });
});
}).observe(d.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] });
} catch (e) {}
d.addEventListener("click", function (e) {
var a = e.target && e.target.closest ? e.target.closest("a[data-cdl-wa-gate]") : null;
if (!a) return;
e.preventDefault();
openModal(a);
}, true);
function pageName(a) {
var p = a && a.getAttribute("data-project");
return p && p !== "hub" ? p : (a && a.getAttribute("data-page")) || "Caminhos da Lapa";
}
function slugOf(name) {
var P = w.CDLForm46 && w.CDLForm46.contract && w.CDLForm46.contract.projects;
if (!P || !name) return "";
for (var k in P) if (Object.prototype.hasOwnProperty.call(P, k) && P[k] === name) return k;
return "";
}
function lockBackground() {
hidden = [];
Array.prototype.forEach.call(d.body.children, function (n) {
if (n === modal || n.nodeName === "SCRIPT" || n.nodeName === "TEMPLATE" || n.hasAttribute("data-cdl-consent")) return;
hidden.push([n, n.hasAttribute("inert")]); n.setAttribute("inert", "");
});
d.documentElement.classList.add("cdl-wag-open");
}
function unlockBackground() {
hidden.forEach(function (x) { if (!x[1]) x[0].removeAttribute("inert"); });
hidden = []; d.documentElement.classList.remove("cdl-wag-open");
}
function closeModal() {
if (!modal) return;
unlockBackground();
d.removeEventListener("keydown", onKey, true);
modal.parentNode.removeChild(modal); modal = null;
var o = opener; opener = null;
try { if (o && o.focus && d.contains(o)) o.focus(); } catch (e) {}
}
function onKey(e) {
if (!modal) return;
if (e.key === "Escape") { e.preventDefault(); if (!sending) closeModal(); return; }
if (e.key !== "Tab") return;
var f = Array.prototype.filter.call(modal.querySelectorAll("button, input, select, a[href]"), function (x) { return !x.disabled && !x.hidden && x.offsetParent !== null && x.getAttribute("tabindex") !== "-1"; });
if (!f.length) return;
var first = f[0], last = f[f.length - 1];
if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
}
function openModal(a) {
if (modal) return;
locked = false; sending = false;
var tpl = d.getElementById(alt() ? "cdl-wag-tpl-alt" : "cdl-wag-tpl");
if (!tpl || !tpl.content) return; // fail-closed: sem modal não há saída
opener = a;
var frag = tpl.content.cloneNode(true);
modal = frag.querySelector(".cdl-wag");
modal.setAttribute("data-project", a.getAttribute("data-project") || "hub");
modal.querySelector("[data-wag-title]").textContent = String(g().title || "").replace("{page}", pageName(a));
d.body.appendChild(frag);
modal.hidden = false;
lockBackground();
d.addEventListener("keydown", onKey, true);
modal.addEventListener("click", function (e) { if (e.target === modal && !sending) closeModal(); });
modal.querySelector("[data-wag-close]").addEventListener("click", function () { if (!sending) closeModal(); });
bindForm(modal.querySelector("#cdl-wag-form"), a);
var coarse = false; try { coarse = !!(w.matchMedia && w.matchMedia("(pointer: coarse)").matches); } catch (e) {}
var box = modal.querySelector(".cdl-wag-box"), n = modal.querySelector("#cdl-wag-nome");
if (coarse && box) { box.setAttribute("tabindex", "-1"); box.focus(); } else if (n) n.focus();
}
function waUrl(nome, reasonVal, page) {
var r = (g().reasons || []).filter(function (x) { return x[0] === reasonVal; })[0] || [];
var clean = String(nome).replace(/\s+/g, " ").trim();
var pt = "Olá, sou " + clean + ". Acessei a página " + page + " no Caminhos da Lapa e gostaria de " + (r[1] || "") + ".\n\nPágina: " + w.location.origin + w.location.pathname;
var text = zh() ? String(g().msg || "").replace("{nome}", clean).replace("{page}", page).replace("{motivo}", r[2] || "") + "\n(" + pt + ")" : pt;
return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text);
}
function bindForm(f, a) {
var $ = function (n) { return f.elements[n]; };
var country = $("pais"), phone = $("telefone_display"), btn = f.querySelector('button[type="submit"]'), manual = f.querySelector("[data-wag-manual]");
var idle = btn.textContent, updRevision = 0, FN = w.CDLForm46;
var endpoint = Array.isArray(C.hosts) && C.hosts.indexOf(w.location.hostname) !== -1 ? C.leadEndpoint : "";
var adapter = FN ? FN.create({ endpoint: endpoint, ackValidator: typeof w.CDLLeadAck === "function" ? w.CDLLeadAck : FN.validateAck }) : null;
d.addEventListener("cdl:consent-changed", function () { if (!w.CDLConsent || !w.CDLConsent.allowed("upd") || !w.CDLUPD || !w.CDLUPD.allowed()) updRevision++; });
function bad(el) { if (el) el.setAttribute("aria-invalid", "true"); }
function busy(b) { sending = b; btn.disabled = b || locked; btn.textContent = b ? (m().sending || "…") : idle; }
function syncCountry() {
var c = country.value;
phone.placeholder = c === "BR" ? "(11) 99999-9999" : c === "OTHER" ? "+ 86 138 0000 0000" : ((alt() ? C.formAlt : C.form) || {}).phoneLocal || "";
phone.setAttribute("autocomplete", c === "OTHER" ? "tel" : "tel-national");
}
country.addEventListener("change", syncCountry); syncCountry();
phone.addEventListener("input", function () {
var raw = String(phone.value || "").trim(), P = w.CDLPhone;
if (!P) return;
if (raw.charAt(0) === "+" || raw.slice(0, 2) === "00") {
var full = raw.replace(/\D/g, "").slice(raw.slice(0, 2) === "00" ? 2 : 0), sel = P.data[country.value];
if (country.value !== "OTHER" && (!sel || full.indexOf(sel[0]) !== 0)) {
var hits = Object.keys(P.data).filter(function (k) { return /^[A-Z]{2}$/.test(k) && full.indexOf(P.data[k][0]) === 0 && P.normalizeE164(raw, k); });
if (hits.length === 1) country.value = hits[0]; else if (P.normalizeE164(raw, "OTHER")) country.value = "OTHER";
syncCountry();
}
return;
}
if (country.value === "BR" && /^[\d\s().-]+$/.test(raw) && raw.charAt(0) !== "0" && raw.replace(/\D/g, "").length <= 11) phone.value = P.formatBrazil(raw);
});
f.addEventListener("submit", function (e) {
e.preventDefault();
if (sending || locked) return;
say("");
var hp = $("website"); if (hp && hp.value) { say(m().err, "err"); return; }
Array.prototype.forEach.call(f.querySelectorAll("[aria-invalid]"), function (x) { x.removeAttribute("aria-invalid"); });
var errs = [], P = w.CDLPhone, nome = $("nome").value, email = $("email").value.trim(), reason = $("motivo").value, renda = $("renda") ? $("renda").value : "";
if (String(nome).trim().length < 2) { errs.push(m().name); bad($("nome")); }
if (!email || !$("email").validity.valid) { errs.push(m().email); bad($("email")); }
var tel = P ? P.normalizeE164(phone.value, country.value) : "";
if (!tel) { errs.push(country.value === "BR" ? m().phoneBr : country.value === "OTHER" ? m().phoneOther : m().phoneCountry); bad(phone); }
if (!(g().reasons || []).some(function (x) { return x[0] === reason; })) { errs.push(g().msgReason); bad($("motivo")); }
if (FN && FN.contract.rendas.length && FN.contract.rendas.indexOf(renda) === -1) { errs.push(m().renda); bad($("renda")); }
if (errs.length) { say(errs[0], "err"); var first = f.querySelector('[aria-invalid="true"]'); if (first) first.focus(); return; }
if (!adapter || !FN || endpoint !== FN.contract.endpoint) { say(g().off, "err"); return; }
var slug = slugOf(a.getAttribute("data-project")), page = pageName(a);
var de = d.documentElement.dataset || {};
var snap = Object.freeze({
project: slug, page_identity: String(de.cdlPageIdentity || "cdl_hub"), product_identity: String(de.cdlProductIdentity || "cdl_portfolio"),
lang: d.documentElement.lang === "zh-Hans" ? "zh-Hans" : "pt-BR", via: "whatsapp"
});
var url = waUrl(nome, reason, page);
var updAtSubmit = !!(w.CDLConsent && w.CDLConsent.allowed("upd") && w.CDLUPD && w.CDLUPD.allowed()), updAtRevision = updRevision;
if (w.CDLUPD) w.CDLUPD.clear();
busy(true); say(m().sending);
var origin = w.CDLAttribution ? w.CDLAttribution.fields({ project: page, placement: C.placementWa || "whatsapp_modal", intent: reason, motivo: ((g().reasons || []).filter(function (x) { return x[0] === reason; })[0] || [])[2] }) : [];
adapter.send({ nome: nome, email: email, telefone: tel, renda: renda, projeto: slug || FN.contract.undecided }, origin).then(async function (r) {
busy(false);
if (r.state === "confirmed") {
var updAccepted = !!(updAtSubmit && updRevision === updAtRevision && w.CDLConsent && w.CDLConsent.allowed("upd") && w.CDLUPD && w.CDLUPD.allowed());
locked = true; btn.disabled = true; f.reset();
var okH = writeHandoff(url), okM = false;
if (okH) { try { okM = !!(w.CDLLeadMarker && w.CDLLeadMarker.write(snap) === true); } catch (e2) {} }
if (okH && okM) {
say(g().opening, "ok");
try {
var binding = w.CDLLeadMarker.takeWrittenBinding(snap);
if (binding && w.CDLUPD && updAccepted) await w.CDLUPD.stage({ ack: true, binding: binding, email: email, phone: tel, consentAtSubmit: true });
if (w.CDLGW && updAccepted) await w.CDLGW.stage({ ack: true, email: email, phone: tel, consentAtSubmit: true });
} catch (_) {}
w.location.assign(THANKS);
return;
}
dropHandoff(); if (w.CDLUPD) w.CDLUPD.clear();
say(g().okManual, "ok");
manual.hidden = false;
manual.addEventListener("click", function () { openWa(url, null); });
} else if (r.state === "unconfirmed") { locked = true; btn.disabled = true; say(m().unconfirmed, "err"); }
else if (r.state === "timeout") say(m().timeout, "err");
else if (r.state === "error_network") say(m().errNet, "err");
else say(m().err, "err");
});
});
}
function writeHandoff(url) {
var s = store(); if (!s) return false;
try { s.setItem(KEY, JSON.stringify({ v: 1, at: Date.now(), url: url, tried: false })); return s.getItem(KEY) !== null; } catch (e) { return false; }
}
function readHandoff() {
var s = store(); if (!s) return null;
try {
var o = JSON.parse(s.getItem(KEY) || "null");
if (!o || o.v !== 1 || typeof o.at !== "number" || Date.now() - o.at > TTL || o.at > Date.now() + 60000 || !WA_RE.test(String(o.url || ""))) { s.removeItem(KEY); return null; }
return o;
} catch (e) { try { s.removeItem(KEY); } catch (_) {} return null; }
}
function markTried(h) { var s = store(); if (!s) return; h.tried = true; try { s.setItem(KEY, JSON.stringify(h)); } catch (e) {} }
function dropHandoff() { var s = store(); if (s) try { s.removeItem(KEY); } catch (e) {} }
function openWa(url, onBlocked) {
var win = null; try { win = w.open(url, "_blank"); } catch (e) {}
if (win) { try { win.opener = null; } catch (e2) {} dropHandoff(); return true; }
if (onBlocked) onBlocked(); else w.location.assign(url);
return false;
}
function leave(url) {
var done = false, t0 = Date.now();
function go() { if (done) return; done = true; w.location.assign(url); }
(function wait() {
if (done) return;
var dl = w.dataLayer;
if (w.google_tag_manager && Array.isArray(dl)) { dl.push({ event: "cdl_wa_gate_flush", eventCallback: go, eventTimeout: FLUSH_MS }); setTimeout(go, FLUSH_MS + 100); return; }
if (Date.now() - t0 >= FLUSH_MS) { go(); return; }
setTimeout(wait, 100);
})();
}
function thanksFlow() {
var root = d.querySelector("[data-cdl-thanks]"); if (!root) return;
var h = readHandoff(); if (!h) return;
var wrap = root.querySelector(".wrap") || root;
var msg = d.createElement("p"); msg.setAttribute("role", "status"); msg.setAttribute("aria-live", "polite"); msg.className = "cdl-wag-status";
var btn = d.createElement("button"); btn.type = "button"; btn.className = "btn cdl-wag-go cdl-wag-open"; btn.textContent = g().button || "WhatsApp"; btn.hidden = true;
wrap.insertBefore(btn, wrap.firstChild); wrap.insertBefore(msg, btn);
function showButton(t) { msg.textContent = t; btn.hidden = false; }
btn.addEventListener("click", function () {
var cur = readHandoff() || h;
openWa(cur.url, function () { btn.hidden = true; msg.textContent = g().going || ""; w.location.assign(cur.url); });
});
w.addEventListener("pageshow", function (e) { if (e.persisted && readHandoff()) showButton(g().again || ""); });
if (h.tried) { showButton(g().again || ""); return; }
markTried(h);
msg.textContent = g().opening || "";
var win = null; try { win = w.open(h.url, "_blank"); } catch (e) {}
if (win) { try { win.opener = null; } catch (e2) {} dropHandoff(); showButton(g().opened || ""); return; }
msg.textContent = g().blocked || ""; btn.hidden = false;
leave(h.url);
}
if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", thanksFlow, { once: true }); else thanksFlow();
})(window, document);
(function (w, d) {
"use strict";
d.addEventListener("click", function (e) {
var a = e.target && e.target.closest ? e.target.closest('a[href*="moretegra.com.br"]') : null;
if (a && w.CDLMeasure) w.CDLMeasure.emit("cdl_handoff_click", "consideration", { component_type: "navigation", target: a.getAttribute("data-target") || a.textContent.trim().slice(0, 60) });
}, true);
})(window, document);
(function (d) {
"use strict";
d.addEventListener("click", function (e) {
var a = e.target && e.target.closest ? e.target.closest("a[data-wa][data-motivo-wa]") : null;
if (a) setTimeout(function () { var s = d.getElementById("cdl-wag-motivo"); if (s && !s.value) s.value = a.getAttribute("data-motivo-wa"); }, 0);
}, true);
})(document);
