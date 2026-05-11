const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { generateLedgerHash } = require("../../core/hash/generateLedgerHash");

const ledgerFilePath = path.join(__dirname, "../../logs/ledger.log");
const publicKeyPath = path.join(__dirname, "../../public.pem");

function verifySignature(hash, signature) {
  const publicKey = fs.readFileSync(publicKeyPath, "utf8");

  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(hash);
  verifier.end();

  return verifier.verify(publicKey, signature, "hex");
}

function verifyLedgerIntegrity() {
  if (!fs.existsSync(ledgerFilePath)) {
    return { valid: true, message: "Ledger vazio." };
  }

  const content = fs.readFileSync(ledgerFilePath, "utf8");
  if (!content.trim()) {
    return { valid: true, message: "Ledger vazio." };
  }

  const lines = content.trim().split("\n");

  let previousHash = null;

  for (let i = 0; i < lines.length; i++) {
    const entry = JSON.parse(lines[i]);

    const { hash, signature, ...entryWithoutHash } = entry;

    const recalculatedHash = generateLedgerHash(entryWithoutHash);

    if (hash !== recalculatedHash) {
      return { valid: false, message: `Hash inválido na linha ${i + 1}` };
    }

    if (entry.previousHash !== previousHash) {
      return { valid: false, message: `Encadeamento inválido na linha ${i + 1}` };
    }

    if (!verifySignature(hash, signature)) {
      return { valid: false, message: `Assinatura inválida na linha ${i + 1}` };
    }

    previousHash = hash;
  }

  return { valid: true, message: "Ledger íntegro e autenticado." };
}

module.exports = {
  verifyLedgerIntegrity
};