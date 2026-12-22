#!/bin/bash
# Checagem rápida, igual no CI. Só precisa do Node: confere JavaScript, dados do Google e arquivos citados.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1

node --input-type=module - <<'JS'
import { existsSync, readdirSync, readFileSync } from "node:fs";
import vm from "node:vm";

const erros = [];
const tentar = (nome, fn) => { try { fn(); } catch (e) { erros.push(`${nome}: ${e.message}`); } };
const js = readdirSync(".").filter((f) => f.endsWith(".js"));
const html = readFileSync("index.html", "utf8");

for (const f of js) tentar(f, () => new vm.Script(readFileSync(f, "utf8"), { filename: f }));

let n = 0;
for (const [, attrs, corpo] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
  n++;
  if (/\bsrc=/.test(attrs)) continue;
  const nome = `index.html, script ${n}`;
  tentar(nome, () => (attrs.includes("ld+json") ? JSON.parse(corpo) : new vm.Script(corpo, { filename: nome })));
}

// Todo arquivo local citado no HTML e no JS precisa existir
const citados = new Set();
for (const [, alvo] of html.matchAll(/(?:src|href)="([^"]+)"/g)) citados.add(alvo);
for (const texto of [html, ...js.map((f) => readFileSync(f, "utf8"))])
  for (const [alvo] of texto.matchAll(/(?<![\w./-])\/?img\/[\w.-]+\.\w+/g)) citados.add(alvo);
// O fundo sorteia nomes sem extensão: const imgs=["agua",...]
for (const [, lista] of html.matchAll(/\bimgs=\[([^\]]+)\]/g)) for (const [, nome] of lista.matchAll(/"([^"]+)"/g)) citados.add(`img/${nome}.jpg`);
for (const alvo of citados) {
  if (/^(https?:|mailto:|tel:|data:|#)/.test(alvo)) continue;
  const arquivo = alvo.split(/[?#]/)[0].replace(/^\//, "");
  if (arquivo && !existsSync(arquivo)) erros.push(`index.html cita ${alvo}, que não existe`);
}

if (erros.length) { console.error("Falhou:\n" + erros.map((e) => `  - ${e}`).join("\n")); process.exit(1); }
console.log(`Tudo passou: ${js.length} arquivos JS, ${n} scripts, ${citados.size} links e imagens`);
JS
