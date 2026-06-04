const express = require("express");
const cors = require("cors");
const net = require("net");

const app = express();

app.use(cors());

let currentWeight = 0;
let lastRawMessage = "";

const scaleSocket = net.createConnection({
  host: "10.10.100.254",
  port: 8899,
});

scaleSocket.on("connect", () => {
  console.log("✅ Conectado na balança");
});

scaleSocket.on("data", (buffer) => {
  const text = buffer.toString();

  console.log("Recebido:", text);

  lastRawMessage = text;

  const match = text.match(/PB:\s*(\d+,\d+)/);

  if (match) {
    currentWeight = Number(
      match[1].replace(",", ".")
    );

    console.log(
      "Peso atualizado:",
      currentWeight
    );
  }
});

scaleSocket.on("error", (err) => {
  console.error(
    "Erro na conexão da balança:",
    err
  );
});

app.get("/weight", (req, res) => {
  res.json({
    weight: currentWeight,
    raw: lastRawMessage,
  });
});

app.listen(3001, () => {
  console.log(
    "🚀 API rodando em http://localhost:3001"
  );
});