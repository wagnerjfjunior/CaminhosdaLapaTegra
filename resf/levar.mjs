/* Leva o núcleo para um site: node levar.mjs <pasta do site>. Grava <site>/resf/ e resf/VERSAO.json com o hash de cada arquivo.
 * No site: node resf/levar.mjs --conferir  → falha se alguém editou a cópia à mão. */
import fs from "node:fs"; import path from "node:path"; import crypto from "node:crypto"; import { fileURLToPath } from "node:url"; import { execFileSync } from "node:child_process";
const AQUI = path.dirname(fileURLToPath(import.meta.url)), sha = f => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
const lista = (d, b = "") => fs.readdirSync(d, { withFileTypes: true }).flatMap(f => f.name === "VERSAO.json" || f.name === "testes" ? [] : f.isDirectory() ? lista(path.join(d, f.name), b + f.name + "/") : [b + f.name]).sort();
if (process.argv[2] === "--conferir") {
  const v = JSON.parse(fs.readFileSync(path.join(AQUI, "VERSAO.json"), "utf8")), at = lista(AQUI), erros = [...at.filter(f => !v.arquivos[f]).map(f => "a mais: " + f), ...Object.keys(v.arquivos).filter(f => !at.includes(f)).map(f => "falta: " + f), ...at.filter(f => v.arquivos[f] && v.arquivos[f] !== sha(path.join(AQUI, f))).map(f => "editado à mão: " + f)];
  erros.forEach(e => console.error("ERRO resf/" + e)); console.log(`resf ${v.commit.slice(0, 7)}: ${at.length} arquivos, ${erros.length} erros`); process.exit(erros.length ? 1 : 0);
}
const site = process.argv[2]; if (!site || !fs.existsSync(site)) throw new Error("informe a pasta do site");
const wv = ["../web-vitals/resf-web-vitals.js", "resf-web-vitals.js"].map(x => path.join(AQUI, x)).find(f => fs.existsSync(f));
if (!wv || !fs.existsSync(path.join(AQUI, "../web-vitals"))) throw new Error("leve a partir do repositório do RESF, não da cópia de um site");
const dest = path.join(site, "resf"); fs.rmSync(dest, { recursive: true, force: true });
const arquivos = {};
for (const f of lista(AQUI)) { const o = path.join(AQUI, f), d = path.join(dest, f); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.copyFileSync(o, d); arquivos[f] = sha(o); }
fs.copyFileSync(wv, path.join(dest, "resf-web-vitals.js")); arquivos["resf-web-vitals.js"] = sha(wv);
fs.writeFileSync(path.join(dest, "VERSAO.json"), JSON.stringify({ origem: "wagnerjfjunior/Blogs-sites-portais-seo", commit: execFileSync("git", ["rev-parse", "HEAD"], { cwd: AQUI }).toString().trim(), arquivos }, null, 1) + "\n");
console.log(`resf levado: ${Object.keys(arquivos).length} arquivos`);
