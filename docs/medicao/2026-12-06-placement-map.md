# Placement `map` nos links de WhatsApp do mapa (2026-12-06)

Alteração: `data-placement="map"` nos 2 links (`a.map-hit`, `a.map-whatsapp`) do cartão do mapa em 6 páginas: `index.html`, `elo/`, `eloduo/`, `home-club/`, `jerivas/`, `reserva/` (12 links). O script inline de cada página já lê `a.dataset.placement || "content"`; nenhuma linha de JS mudou.

Medição real (clique, Playwright): antes, os 12 links emitiam `cdl_whatsapp_click` com `placement=content`; depois, `map`. Badge flutuante (`quick-wa`, `data-placement="floating"`) inalterado e já correto. Sem eventos duplicados.

Limites (fato): o HTML publicado não carrega GTM nem GA4, então os eventos `cdl_*` não chegam ao GA4; o botão `quick-main` (formulário) não emite evento. Nada foi medido em produção.

Relatório completo, método, CSVs, dados brutos e scripts: repositório MoreNumTegra, PR #691, pasta `docs/medicao/2026-12-06-badge-wa-placement/` (README.md é o handoff para avaliação).
