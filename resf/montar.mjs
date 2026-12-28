/* RESF · núcleo de runtime. Fonte única dos módulos de consentimento, medição, origem, formulário e WhatsApp.
 * O site só entrega configuração: nada de cópia editada à mão. Uso no build do site:
 *   import { montar } from "./resf/montar.mjs";  const { js, hash } = montar({ sigla, nome, dominio, form, config, extras });
 * extras: caminhos de scripts próprios do site (galeria, filtro), somados no fim. */
import fs from "node:fs";
import crypto from "node:crypto";

export const ORDEM = ["consent", "resf-upd", "upd-bridge", "gateway-meta", "lead-marker", "measurement", "attribution", "phone-resf-v1", "lead-adapter", "lead-form", "lead-thanks", "wa-gate"];
const PASTA = new URL("./modulos/", import.meta.url);

export function validar({ sigla, nome, dominio, host, form, config: c = {} }) {
  const e = [];
  if (host && ![dominio, "www." + dominio].includes(host)) e.push("host: o próprio domínio, com ou sem www");
  if (!/^[a-z]{2,4}$/.test(sigla || "")) e.push("sigla: 2 a 4 letras minúsculas");
  if (!nome) e.push("nome");
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(dominio || "") || /^www\./.test(dominio || "")) e.push("dominio sem www");
  if (!/^\d{1,4}$/.test(String(form || ""))) e.push("form: número do formulário da Greenn");
  if (!Array.isArray(c.hosts) || c.hosts.join() !== (host || "www." + dominio)) e.push("config.hosts: exatamente o endereço canônico");
  if (c.gtmId && !/^GTM-[A-Z0-9]+$/.test(c.gtmId)) e.push("config.gtmId");
  if (c.gtmId && !/^G-[A-Z0-9]{6,12}$/.test(c.ga4Id || "")) e.push("config.ga4Id é obrigatório com GTM");
  if (!Array.isArray(c.ids) || !c.ids.length) e.push("config.ids: sem lista de páginas nenhuma conversão é aceita");
  const nomes = (c.ids || []).map(i => i[0] + "|" + i[2]);
  if (new Set(nomes).size !== nomes.length) e.push("config.ids: duas páginas com o mesmo nome");
  if (!c.projects || !Object.keys(c.projects).length) e.push("config.projects");
  if (c.obrigado && !["/obrigado", "/obrigado/"].includes(c.obrigado)) e.push("config.obrigado: só /obrigado ou /obrigado/ (medição e Meta conferem essa rota)");
  if (e.length) throw new Error("RESF runtime: configuração inválida → " + e.join("; "));
}
/* Endereço canônico: www por padrão. Site que já ranqueia sem www informa host = dominio, para nenhum endereço mudar. */
export const hostDe = s => s.host || "www." + s.dominio;
export const trocar = (txt, s) => txt.replaceAll("{{HOST}}", hostDe(s)).replaceAll("{{DOMINIO_RE}}", s.dominio.replaceAll(".", "\\.")).replaceAll("{{DOMINIO}}", s.dominio)
  .replaceAll("{{NOME}}", s.nome).replaceAll("{{U}}", s.sigla.toUpperCase()).replaceAll("{{l}}", s.sigla).replaceAll("{{N}}", String(s.form));

/* Arquivos que o build PRECISA publicar na raiz do site, além do site.js. Sem isto a velocidade real não é medida. */
export function publicos() {
  const f = ["./resf-web-vitals.js", "../web-vitals/resf-web-vitals.js"].map(x => new URL(x, import.meta.url)).find(u => fs.existsSync(u));
  if (!f) throw new Error("RESF runtime: falta resf-web-vitals.js");
  return { "resf-web-vitals.js": fs.readFileSync(f, "utf8") };
}

export function montar(s) {
  validar(s);
  const base = ORDEM.map(m => trocar(fs.readFileSync(new URL(m + ".js", PASTA), "utf8"), s));
  const extras = (s.extras || []).map(f => fs.readFileSync(f, "utf8"));
  const js = `window.${s.sigla.toUpperCase()}_CONFIG=${JSON.stringify(s.config)};\n` + [...base, ...extras].join("\n")
    .replace(/^\s*\/\*[\s\S]*?\*\/\s*$/gm, "").replace(/^\s*\/\/.*$/gm, "").replace(/^\s+/gm, "").replace(/\n{2,}/g, "\n");
  const sobra = js.match(/\{\{\w+\}\}/); if (sobra) throw new Error("RESF runtime: marcador sem valor " + sobra[0]);
  return { js, hash: crypto.createHash("sha1").update(js).digest("hex").slice(0, 8) };
}
