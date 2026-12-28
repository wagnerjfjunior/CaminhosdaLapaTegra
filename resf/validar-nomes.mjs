/* RESF · toda página pública tem nome próprio. Uso: node validar-nomes.mjs <pasta do site> <sigla> [--ignorar=404.html]
 * Confere data-<sigla>-page-identity, -product-identity e -route em cada HTML: presentes, válidos, sem repetição e com a rota certa. */
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
export function validarNomes(pasta, sigla, ignorar = ["404.html"]) {
  const erros = [], visto = new Map(), paginas = [];
  const anda = d => fs.readdirSync(d, { withFileTypes: true }).forEach(f => {
    if (["node_modules", ".git", "docs", "tests", "qa", "resf"].includes(f.name)) return;
    const p = path.join(d, f.name); if (f.isDirectory()) return anda(p);
    if (!f.name.endsWith(".html") || ignorar.includes(path.relative(pasta, p)) || /^google[0-9a-f]+\.html$/.test(f.name)) return;
    const rel = "/" + path.relative(pasta, p).split(path.sep).join("/"), rota = rel.replace(/index\.html$/, "").replace(/\.html$/, "");
    const tag = (fs.readFileSync(p, "utf8").match(/<html[^>]*>/i) || [""])[0], at = n => (tag.match(new RegExp(`data-${sigla}-${n}="([^"]*)"`)) || [])[1];
    const pg = at("page-identity"), pr = at("product-identity"), rt = at("route");
    if (!/^[a-z0-9][a-z0-9_-]{1,63}$/.test(pg || "")) erros.push(`${rel}: sem nome de página válido`);
    else if (visto.has(pg)) erros.push(`${rel}: nome "${pg}" repetido (já em ${visto.get(pg)})`); else visto.set(pg, rel);
    if (!/^[a-z0-9][a-z0-9_-]{1,63}$/.test(pr || "")) erros.push(`${rel}: sem produto válido`);
    if ((rt || "").replace(/\/+$/, "") !== rota.replace(/\/+$/, "")) erros.push(`${rel}: rota "${rt}" diferente de "${rota}"`);
    paginas.push(rel);
  });
  anda(pasta);
  if (!paginas.length) erros.push("nenhuma página encontrada");
  return { erros, paginas };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [pasta, sigla] = process.argv.slice(2), ig = (process.argv.find(a => a.startsWith("--ignorar=")) || "--ignorar=404.html").slice(10).split(",");
  const r = validarNomes(pasta, sigla, ig); r.erros.forEach(e => console.error("ERRO " + e));
  console.log(`nomes: ${r.paginas.length} páginas, ${r.erros.length} erros`); process.exit(r.erros.length ? 1 : 0);
}
