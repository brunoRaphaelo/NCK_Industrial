// tools/dump_scale.js
// Captura CRUA do stream da balança (indicador IDP-7000 via conversor RS485->Wi-Fi)
// para análise do protocolo serial. Diferente da API, registra os BYTES crus (hex),
// o que revela o terminador (CR/LF), o formato exato do quadro e campos como PB/PL.
//
// Uso:
//   node tools/dump_scale.js [segundos] [arquivo]
//   ex: node tools/dump_scale.js 40 dump.txt
//
// Variáveis de ambiente (opcionais): SCALE_HOST, SCALE_PORT
// Pré-requisito: o computador precisa estar conectado no Wi-Fi do conversor da balança.

const net = require("net");
const fs = require("fs");

const HOST = process.env.SCALE_HOST || "10.10.100.254";
const PORT = Number(process.env.SCALE_PORT || 8899);
const SECS = Number(process.argv[2] || 40);
const OUT = process.argv[3] || `dump-${Date.now()}.txt`;

const out = fs.createWriteStream(OUT);
const log = (line) => {
  process.stdout.write(line + "\n");
  out.write(line + "\n");
};

log(`# captura ${HOST}:${PORT} por ${SECS}s — ${new Date().toISOString()}`);
log(`# FAÇA nesta ordem enquanto grava (vá anotando o segundo de cada passo):`);
log(`#  1) plataforma vazia   2) ponha peso e ESPERE estabilizar   3) aperte TARA`);
log(`#  4) ponha peso de novo   5) retire tudo (peso negativo)   6) sobrecarregue, se der`);
log(`# colunas: t_ms | hex | ascii (caractere de controle vira ".")`);

const t0 = Date.now();
const sock = net.createConnection({ host: HOST, port: PORT }, () =>
  log(`# conectado (+${Date.now() - t0}ms)`)
);

sock.on("data", (buf) => {
  const t = String(Date.now() - t0).padStart(6, " ");
  const hex = (buf.toString("hex").match(/../g) || []).join(" ");
  const ascii = buf.toString("latin1").replace(/[^\x20-\x7e]/g, ".");
  log(`${t} | ${hex} | ${ascii}`);
});

sock.on("error", (e) => log(`# ERRO: ${e.message}`));
sock.on("close", () => log(`# conexão fechada (+${Date.now() - t0}ms)`));

setTimeout(() => {
  log("# fim da captura");
  sock.end();
  out.end(() => process.exit(0));
}, SECS * 1000);
