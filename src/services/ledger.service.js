const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { v4: uuidv4 } = require("uuid");

const { createLedgerSnapshot } = require("./ledgerSnapshot.service");

const ledgerFilePath = path.join(__dirname, "../../logs/ledger.log");
const privateKeyPath = path.join(__dirname, "../../private.pem");

/**
 * Garante que a pasta de logs exista
 */
function ensureLogsDirectory() {
  const logsDir = path.dirname(ledgerFilePath);
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
  }
}

/**
 * Retorna último hash do ledger
 */
function getLastHash() {
  if (!fs.existsSync(ledgerFilePath)) return null;

  const content = fs.readFileSync(ledgerFilePath, "utf8");
  if (!content.trim()) return null;

  const lines = content.trim().split("\n");
  const lastEntry = JSON.parse(lines[lines.length - 1]);

  return lastEntry.hash;
}

/**
 * Gera hash SHA-256 determinístico
 */
function generateHash(entryData) {
  const dataString = JSON.stringify(entryData);
  return crypto.createHash("sha256").update(dataString).digest("hex");
}

/**
 * Assina digitalmente o hash
 */
function signHash(hash) {
  const privateKey = fs.readFileSync(privateKeyPath, "utf8");

  const signer = crypto.createSign("RSA-SHA256");
  signer.update(hash);
  signer.end();

  return signer.sign(privateKey, "hex");
}

/**
 * Registra nova entrada no ledger
 */
function registerLedgerEntry(entryType, payload) {
  ensureLogsDirectory();

  const previousHash = getLastHash();

  const baseEntry = {
    id: uuidv4(),
    entryType,
    timestamp: new Date().toISOString(),
    payload,
    previousHash
  };

  // Gerar hash do bloco
  const hash = generateHash(baseEntry);

  // Assinar hash
  const signature = signHash(hash);

  const finalEntry = {
    ...baseEntry,
    hash,
    signature
  };

  fs.appendFileSync(
    ledgerFilePath,
    JSON.stringify(finalEntry) + "\n"
  );

  // 🔄 Rotação automática a cada 5 entradas
  const content = fs.readFileSync(ledgerFilePath, "utf8");
  const totalEntries = content.trim().split("\n").length;

  if (totalEntries % 5 === 0) {
    console.log("🔄 Rotação automática de snapshot...");
    createLedgerSnapshot();
  }

  return finalEntry;
}

module.exports = {
  registerLedgerEntry
};