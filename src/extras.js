/* Caminhos da Lapa · saída para o MoreTegra (lançamentos e obras ficam lá). */
(function (w, d) {
  "use strict";
  d.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="moretegra.com.br"]') : null;
    if (a && w.CDLMeasure) w.CDLMeasure.emit("cdl_handoff_click", "consideration", { component_type: "navigation", target: a.getAttribute("data-target") || a.textContent.trim().slice(0, 60) });
  }, true);
})(window, document);
