/* {{U}} · página /obrigado/. Consome o marcador (uma vez) ANTES de qualquer coisa. Com marcador válido:
 * mostra a confirmação no idioma de origem (funciona sem analytics) e, só se analytics estiver
 * consentido neste momento, emite {{l}}_lead_success uma única vez. Sem marcador (acesso direto,
 * reload, expirado, adulterado): texto neutro e nenhuma conversão. Sem backfill pós-consentimento. */
(function (w, d) {
  "use strict";
  var root = d.querySelector("[data-{{l}}-thanks]");
  if (!root || w.__{{l}}ThanksDone) return;
  w.__{{l}}ThanksDone = true;
  var snap = w.{{U}}LeadMarker ? w.{{U}}LeadMarker.consume() : null;
  if (!snap) { if (w.{{U}}UPD) w.{{U}}UPD.clear(); return; }
  var zh = snap.lang === "zh-Hans";
  d.documentElement.lang = zh ? "zh-Hans" : "pt-BR";
  Array.prototype.forEach.call(root.querySelectorAll(".thanks-pt"), function (e) { e.hidden = zh; });
  Array.prototype.forEach.call(root.querySelectorAll(".thanks-zh"), function (e) { e.hidden = !zh; });
  Array.prototype.forEach.call(root.querySelectorAll("[data-thanks-ok]"), function (e) { e.hidden = false; });
  Array.prototype.forEach.call(root.querySelectorAll("[data-thanks-neutral]"), function (e) { e.hidden = true; });
  if (w.{{U}}Measure && w.{{U}}Consent && w.{{U}}Consent.allowed("analytics")) { if (!w.{{U}}Measure.leadSuccess(snap) && w.{{U}}UPD) w.{{U}}UPD.clear(); }
  else if (w.{{U}}UPD) w.{{U}}UPD.clear();
})(window, document);
