"""Percorre as 8 páginas num Chromium sem rede: consentimento, medição, formulário, WhatsApp e obrigado. Nenhum lead real."""
import json, re, sys
from pathlib import Path
from urllib.parse import urlparse, parse_qs, unquote
from playwright.sync_api import sync_playwright

R = Path(__file__).resolve().parents[1]; H = "https://www.caminhosdalapategra.com.br"
PAG = [(p["rota"], p["pagina"], p["produto"], p["nome"]) for p in json.loads((R / "site.config.json").read_text())["paginas"]]
MIME = {".js": "application/javascript", ".css": "text/css", ".html": "text/html; charset=utf-8"}
UTM = "?utm_source=google&utm_medium=cpc&utm_campaign=teste-a&gclid=ABC123"

def campos(body):
    return {m[0]: m[1] for m in re.findall(r'name="([^"]+)"\r?\n\r?\n(.*?)\r?\n--', body, re.S)}

with sync_playwright() as pw:
    kw = {"channel": "chrome"} if "--chrome" in sys.argv else {}
    # Proxy inexistente: o que escapar do route (fetch keepalive do gateway da Meta) morre aqui e não vira evento real.
    b = pw.chromium.launch(args=["--proxy-server=http://127.0.0.1:9", "--proxy-bypass-list=<-loopback>"], **kw)
    def nova(ack=True, larg=390, host=H):
        ctx = b.new_context(viewport={"width": larg, "height": 844}); posts, fora, erros = [], [], []
        def rota(r):
            q = r.request; u = urlparse(q.url)
            if q.url.startswith(host):
                f = R / (u.path.lstrip("/") + ("index.html" if u.path.endswith("/") else ""))
                return r.fulfill(path=f, content_type=MIME.get(f.suffix, "application/octet-stream")) if f.is_file() else r.fulfill(status=404, body="")
            if "gdigital.com.br/form" in q.url:
                c = campos((q.post_data_buffer or b"").decode("utf-8")); posts.append(c)
                lead = {"id": 1, "register_form": 46, "status": "active", "origin": "Painel antigo", "name": c.get("nome"), "email": c.get("email"), "phone": c.get("telefone")}
                return r.fulfill(status=200, headers={"access-control-allow-origin": "*"}, content_type="application/json", body=json.dumps({"lead": lead} if ack else {"ok": 1}))
            fora.append(q.url)
            if "wa.me" in q.url: return r.fulfill(status=200, body="wa")
            r.abort()
        ctx.route("**/*", rota); t = ctx.new_page(); t.on("pageerror", lambda e: erros.append(str(e)))
        return ctx, t, posts, fora, erros
    n = lambda t, e: t.evaluate("e=>dataLayer.filter(v=>v.event===e)", e)
    med = lambda f: [u for u in f if re.search(r"googletagmanager|google-analytics|clarity|facebook", u)]
    def preenche(t, f):
        t.fill(f + " [name=nome]", "Ana Teste"); t.fill(f + " [name=email]", "ana@example.com"); t.fill(f + " [name=telefone_display]", "11987654321")

    for rota, pag, prod, nome in PAG:
        # Recusa: nada é medido e o cadastro funciona só com a página do pedido.
        ctx, t, posts, fora, erros = nova(); t.goto(H + rota + UTM); t.click("[data-cdl-reject]")
        assert not med(fora), fora; assert not n(t, "cdl_page_view")
        preenche(t, "#cdl-lead-form"); t.click("#cdl-lead-form button[type=submit]"); t.wait_for_url("**/obrigado/")
        p = posts[0]; assert p["form_id"] == "46" and p["telefone"] == "+5511987654321" and p["conversion_page"] == rota and p["form_placement"] == "cdl_formulario", p
        assert p["texto-livre"].endswith("| " + nome), p; assert not {"utm_source", "gclid", "event_id", "ga_client_id"} & set(p), p
        assert not n(t, "cdl_lead_success") and not med(fora); assert t.locator("[data-thanks-ok]").is_visible(); assert not erros, erros; ctx.close()

        # Aceite: visita, intenção, cadastro no modal, conversão uma vez, origem completa e WhatsApp só depois.
        ctx, t, posts, fora, erros = nova(larg=1280); t.goto(H + rota + UTM); assert not med(fora); t.click("[data-cdl-accept]")
        v = n(t, "cdl_page_view"); assert len(v) == 1 and v[0]["page_identity"] == pag and v[0]["product_identity"] == prod, v
        t.wait_for_timeout(150); assert any("GTM-P5PVR956" in u for u in fora), fora
        assert t.locator('a[href*="wa.me"]').count() == 0; assert t.locator("[data-cdl-wa-gate]").count() == (13 if rota == "/" else 4)
        t.click(".quick-wa"); assert nome in t.locator("[data-wag-title]").inner_text(); assert not any("wa.me" in u for u in fora)
        t.click("#cdl-wag-form button[type=submit]"); assert t.locator("[data-wag-msg]").inner_text() == "Informe seu nome."
        preenche(t, "#cdl-wag-form"); t.select_option("#cdl-wag-motivo", "visita"); t.click("#cdl-wag-form button[type=submit]")
        t.wait_for_url(re.compile("obrigado|wa.me")); t.wait_for_timeout(400)
        p = posts[0]; assert p["form_placement"] == "cdl_whatsapp" and p["utm_campaign"] == "teste-a" and p["gclid"] == "ABC123" and p["intent_type"] == "visita" and p["event_id"], p
        wa = [u for u in fora if "wa.me" in u] or [x.url for x in ctx.pages if "wa.me" in x.url]
        assert wa and "5511960779328" in wa[0] and nome in unquote(wa[0]), (wa, [x.url for x in ctx.pages])
        if "obrigado" in t.url:
            s = n(t, "cdl_lead_success"); assert len(s) == 1 and s[0]["page_identity"] == pag and s[0]["placement"] == "whatsapp_modal", s; t.reload(); assert not n(t, "cdl_lead_success")
        assert len(posts) == 1 and not erros, erros
        t.goto(H + rota); t.evaluate("scrollTo(0,document.body.scrollHeight)"); t.click("[data-cdl-manage]"); t.click("[data-cdl-reject]"); t.wait_for_timeout(300)
        assert not t.evaluate("CDLConsent.allowed('analytics')") and t.evaluate("window['ga-disable-G-PMFXKF7HX1']") is True; ctx.close()

        # Largura: sem rolagem lateral em celular estreito.
        ctx, t, *_ = nova(larg=320); t.goto(H + rota); assert t.evaluate("document.documentElement.scrollWidth") <= 320, rota; ctx.close(); print("PASS", rota)

    # Home: cada botão abre o cadastro com o motivo e o empreendimento certos, e a mensagem do WhatsApp sai pronta.
    for seletor, motivo, frase in [(".hero .btn-primary", "informacoes", "Acessei a página Caminhos da Lapa no Caminhos da Lapa e gostaria de receber mais informações."), (".hero .btn-claro", "visita", "Acessei a página Caminhos da Lapa no Caminhos da Lapa e gostaria de agendar uma visita."), ("[data-produto='Garden Design'][data-motivo-wa=informacoes]", "informacoes", "Acessei a página Garden Design no Caminhos da Lapa e gostaria de receber mais informações."), ("[data-produto='Nova Vivere'][data-motivo-wa=visita]", "visita", "Acessei a página Nova Vivere no Caminhos da Lapa e gostaria de agendar uma visita."), (".cdl-pronto a", "disponibilidade", "Acessei a página Caminhos da Lapa ELO DUO no Caminhos da Lapa e gostaria de verificar a disponibilidade."), (".cdl-visita .btn-escuro", "localizacao", "Acessei a página Caminhos da Lapa no Caminhos da Lapa e gostaria de receber a localização do stand.")]:
        ctx, t, posts, fora, erros = nova(); t.goto(H + "/"); t.click("[data-cdl-reject]"); t.click(seletor); t.wait_for_timeout(100)
        assert t.input_value("#cdl-wag-motivo") == motivo; preenche(t, "#cdl-wag-form"); t.click("#cdl-wag-form button[type=submit]"); t.wait_for_url(re.compile("obrigado|wa.me")); t.wait_for_timeout(400)
        msg = unquote(([u for u in fora if "wa.me" in u] or [x.url for x in ctx.pages if "wa.me" in x.url])[0]); assert "Olá, sou Ana Teste. " + frase in msg.replace("+", " "), msg
        assert posts[0]["intent_type"] == motivo and len(posts) == 1 and not erros; print("PASS", seletor, "|", posts[0]["texto-livre"]); ctx.close()
    # O endereço do stand só aparece no rodapé e nos dados estruturados.
    corpo = re.sub(r"<(script|style|footer)\b.*?</\1>", "", (R / "index.html").read_text(), flags=re.S); assert "Fortunato" not in corpo

    # Resposta sem confirmação: não conta lead, não vai para obrigado e trava o reenvio.
    ctx, t, posts, fora, erros = nova(ack=False); t.goto(H + "/jerivas/"); t.click("[data-cdl-accept]"); preenche(t, "#cdl-lead-form"); t.click("#cdl-lead-form button[type=submit]"); t.wait_for_timeout(500)
    assert "obrigado" not in t.url and "ainda não conseguimos confirmar" in t.locator("#cdl-lead-form .form-msg").first.inner_text() and not n(t, "cdl_lead_success"); assert t.locator("#cdl-lead-form button[type=submit]").is_disabled(); ctx.close()
    # Fora do domínio oficial nada é enviado nem medido.
    ctx, t, posts, fora, erros = nova(host="https://previa.example"); t.goto("https://previa.example/jerivas/"); t.click("[data-cdl-accept]"); preenche(t, "#cdl-lead-form"); t.click("#cdl-lead-form button[type=submit]"); t.wait_for_timeout(300); assert not posts and not med(fora); ctx.close()
    ctx, t, posts, fora, erros = nova(); t.goto(H + "/politicadeprivacidade/"); t.click("[data-cdl-reject]"); t.click("[data-cdl-open-prefs]"); assert t.locator("[data-cdl-consent]").is_visible(); assert not erros; ctx.close()
    b.close(); print("PASS confirmação, prévia e política")
