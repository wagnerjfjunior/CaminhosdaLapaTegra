/* Aplica o núcleo RESF nas páginas estáticas. Gera assets/resf.js, assets/resf.css, /obrigado/, /politicadeprivacidade/ e os blocos comuns.
 * Pode rodar quantas vezes quiser: o resultado é o mesmo. --conferir falha se o que está no Git não é o que a configuração gera. */
import fs from "node:fs"; import path from "node:path"; import crypto from "node:crypto";
import { montar, publicos } from "../resf/montar.mjs"; import * as P from "../resf/partes.mjs"; import { validarNomes } from "../resf/validar-nomes.mjs";
const C = JSON.parse(fs.readFileSync("site.config.json", "utf8")), l = C.sigla, POL = "/politicadeprivacidade/", D = `https://www.${C.dominio}`;
const conferir = process.argv.includes("--conferir"), saida = {}, META = !!C.medicao.gateway;
const EXTRA = [{ arquivo: "politicadeprivacidade/index.html", rota: POL, pagina: "cdl_privacidade", produto: "cdl_portfolio", nome: C.nome }, { arquivo: "obrigado/index.html", rota: "/obrigado/", pagina: "cdl_obrigado", produto: "cdl_portfolio", nome: C.nome }];
const MOTIVOS = [["informacoes", "receber mais informações", "Receber mais informações"], ["visita", "agendar uma visita", "Agendar uma visita"], ["localizacao", "receber a localização do stand", "Receber a localização do stand"], ...P.MOTIVOS.filter(m => m[0] !== "visita")];
const produtos = C.paginas.filter(p => p.produto !== "cdl_portfolio");
const config = { whatsapp: C.whatsapp, gtmId: C.medicao.gtm, ga4Id: C.medicao.ga4, clarityId: C.medicao.clarity, gateway: C.medicao.gateway, hosts: ["www." + C.dominio], leadEndpoint: "https://back.gdigital.com.br/form/register",
  projects: Object.fromEntries(produtos.map(p => [p.produto, p.nome])), ids: [...C.paginas, EXTRA[0]].map(p => [p.pagina, p.produto, "pt-BR"]), rotas: Object.fromEntries(produtos.map(p => [p.rota.replace(/\/$/, ""), ["project", p.produto]])),
  lugares: { header: ".site-header", floating: ".quick" }, placementForm: "cdl_formulario", placementWa: "cdl_whatsapp", textoLivre: true, form: { phoneLocal: "Número com código de área", msgs: P.MSGS }, waGate: P.configWaGate(MOTIVOS) };
const { js, hash } = montar({ sigla: l, nome: C.nome, dominio: C.dominio, form: C.form, config, extras: ["src/extras.js"] });
const css = P.css(l) + fs.readFileSync("src/tema.css", "utf8"), hc = crypto.createHash("sha1").update(css).digest("hex").slice(0, 8);
saida["assets/resf.js"] = js; saida["assets/resf.css"] = css; Object.assign(saida, publicos());
const cabeca = `<!--RESF:cabeca--><link rel="stylesheet" href="/assets/resf.css?v=${hc}"><script src="/assets/resf.js?v=${hash}" defer></script><!--/RESF:cabeca-->`;
const rodape = `<!--RESF:rodape--><div class="wrap rs-rodape"><p><a href="${POL}">Política de Privacidade</a></p>${P.gerenciar(l)}</div><!--/RESF:rodape-->`;
const fim = `<!--RESF:fim-->${P.aviso({ sigla: l, meta: META, politica: POL })}\n${P.waGate({ sigla: l, politica: POL, motivos: MOTIVOS })}<!--/RESF:fim-->`;
const html = p => `<html lang="pt-BR" data-${l}-page-identity="${p.pagina}" data-${l}-product-identity="${p.produto}" data-${l}-route="${p.rota}" data-nome="${P.x(p.nome)}">`;
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const um = (s, re, novo, oque) => { const n = (s.match(new RegExp(re.source, re.flags.replace("g", "") + "g")) || []).length; if (n !== 1) throw new Error(`${oque}: esperado 1, achei ${n}`); return s.replace(re, () => novo); };
const bloco = (s, nome, novo, antes) => { const re = new RegExp(`<!--RESF:${nome}-->[\\s\\S]*?<!--/RESF:${nome}-->`); return re.test(s) ? s.replace(re, () => novo) : um(s, antes, novo + s.match(antes)[0], nome); };
function formulario(s, p) {
  const f = s.match(/<form class="form"[\s\S]*?<\/form>/)[0], ops = [...f.match(/<select name="(?:texto-livre|motivo)"[\s\S]*?<\/select>/)[0].matchAll(/<option(?: value="([^"]*)")?>([^<]*)<\/option>/g)];
  const botao = f.match(/<button class="submit"[^>]*>([^<]*)<\/button>/)[1];
  const novo = `<form class="form" id="${l}-lead-form" data-clarity-mask="true" novalidate method="post" action="about:blank" onsubmit="return false"><fieldset class="rs-fs" data-${l}-lead-fs disabled>
<label class="field">O que você procura?<select name="motivo" required>${ops.map(([, v, t]) => `<option value="${slug(v || t)}">${t}</option>`).join("")}</select></label>
<label class="field">Nome<input name="nome" autocomplete="name" maxlength="120" required></label>
<label class="field">E-mail<input name="email" type="email" autocomplete="email" maxlength="160" required></label>
<div class="rs-tel"><div><label for="l-pais">País</label><select id="l-pais" name="pais" autocomplete="country">${P.opcoesPais()}</select></div><div><label for="l-tel">Telefone / WhatsApp</label><input id="l-tel" name="telefone_display" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="24" required></div></div>
<input type="hidden" name="project" value="${p.produto === "cdl_portfolio" ? "indeciso" : p.produto}"><div class="rs-mel" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
<button class="submit" type="submit" disabled>${botao}</button><p class="form-note">Usamos seus dados para responder a este pedido. <a href="${POL}" target="_blank" rel="noopener">Política de Privacidade</a></p></fieldset>
<p class="message form-msg" role="status" aria-live="polite"></p><noscript><p class="form-msg err">Ative o JavaScript do navegador para enviar o formulário.</p></noscript></form>`;
  if (/<select name="motivo" data-livre/.test(f)) return s; // a home tem opções agrupadas próprias
  return um(s, /<form class="form"[\s\S]*?<\/form>/, novo, "formulário");
}
for (const p of C.paginas) {
  let s = fs.readFileSync(p.arquivo, "utf8");
  s = um(s, /<html[^>]*>/, html(p), "html");
  s = bloco(s, "cabeca", cabeca, /<\/head>/); s = bloco(s, "rodape", rodape, /<\/footer>/); s = bloco(s, "fim", fim, /<\/body>/);
  s = s.replace(/<script src="\/assets\/consent-v3\.js"><\/script>\s*/, "").replace(/<script>\s*\(\(\)=>\{"use strict";\s*const page="[\s\S]*?<\/script>\s*/, "");
  // Galeria e plantas: o evento passa pelo medidor comum, que só emite com aceite.
  s = s.replace(/window\.dataLayer=window\.dataLayer\|\|\[\];window\.dataLayer\.push\(\{event:"(cdl_\w+)",?/g, 'window.CDLMeasure?.emit("$1","consideration",{');
  s = s.replace(/(CDLMeasure\?\.emit\("cdl_\w+","consideration",\{project_name:)"[^"]*"/g, (_, i) => i + JSON.stringify(p.nome));
  s = s.replace(/<a ([^>]*https:\/\/wa\.me\/[^>]*)>/g, (_, at) => { at = at.replace(/ ?data-(?:wa|place|project|page)(?:="[^"]*")?(?=\s|$)/g, "").trim(); const lugar = (at.match(/data-placement="([^"]*)"/) || [])[1] || "content"; const prod = (at.match(/data-produto="([^"]*)"/) || [])[1]; return `<a ${at} data-wa data-place="${lugar}" data-project="${prod || P.x(p.produto === "cdl_portfolio" ? "hub" : p.nome)}" data-page="${P.x(p.nome)}">`; });
  saida[p.arquivo] = formulario(s, p);
}
const simples = (p, titulo, desc, corpo) => `<!doctype html>
${html(p)}
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${titulo}</title><meta name="description" content="${desc}"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${D}${p.rota}"><link rel="icon" href="/favicon.ico">${cabeca}</head>
<body class="rs-pagina"><header class="site-header"><div class="wrap"><a href="/">Caminhos da Lapa</a></div></header><main id="conteudo">${corpo}</main>
<footer><p class="wrap">Sabrina da Tegra · Corretora Tegra Vendas · CRECI-SP 209.905-F.</p>${rodape}</footer>
${fim}</body></html>
`;
saida[EXTRA[0].arquivo] = simples(EXTRA[0], "Política de Privacidade | Caminhos da Lapa", "Como o site Caminhos da Lapa trata os seus dados pessoais, conforme a LGPD.", P.politica({ sigla: l, dominio: C.dominio, ...C.privacidade, flags: { META, MAPA: true } }));
saida[EXTRA[1].arquivo] = simples(EXTRA[1], "Recebemos seu contato | Caminhos da Lapa", "Contato recebido.", P.obrigado(l, "/", "Voltar ao Caminhos da Lapa"));
let dif = 0;
for (const [f, t] of Object.entries(saida)) { if (fs.existsSync(f) && fs.readFileSync(f, "utf8") === t) continue; dif++; if (conferir) console.error("ERRO desatualizado: " + f); else { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, t); } }
const n = validarNomes(".", l); n.erros.forEach(e => console.error("ERRO " + e));
const sobra = Object.entries(saida).filter(([f, t]) => f.endsWith(".html") && /consent-v3\.js|dataLayer\.push|data-cdl-form|name="form_id"/.test(t)).map(([f]) => f); sobra.forEach(f => console.error("ERRO código antigo em " + f));
console.log(`resf cdl: ${n.paginas.length} páginas, js ${hash}, ${dif} ${conferir ? "divergentes" : "gravados"}`);
if (n.erros.length || sobra.length || (conferir && dif)) process.exit(1);
