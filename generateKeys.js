const { generateKeyPairSync } = require("crypto");
const fs = require("fs");

// Gera par de chaves RSA 2048
const { publicKey, privateKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: "spki",
    format: "pem",
  },
  privateKeyEncoding: {
    type: "pkcs8",
    format: "pem",
  },
});

// Salva os arquivos
fs.writeFileSync("private.pem", privateKey);
fs.writeFileSync("public.pem", publicKey);

console.log("✅ Chaves RSA geradas com sucesso!");