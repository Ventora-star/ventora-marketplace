const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ledgerFilePath = path.join(__dirname, "../../logs/ledger.log");
const snapshotPath = path.join(__dirname, "../../logs/ledger.snapshot.json");
const privateKeyPath = path.join(__dirname, "../../private.pem");
const publicKeyPath = path.join(__dirname, "../../public.pem");

/**
 * Calcula Merkle Root a partir de lista de hashes
 */
function calculateMerkleRoot(hashes) {
  if (!hashes || hashes.length === 0) return null;

  let nodes = [...hashes];

  while (nodes.length > 1) {
    const nextLevel = [];

    for (let i = 0; i < nodes.length; i += 2) {
      if (i + 1 < nodes.length) {
        const combined = nodes[i] + nodes[i + 1];
        const hash = crypto.createHash("sha256").update(combined).digest("hex");
        nextLevel.push(hash);
      } else {
        // Se número ímpar, duplica o último
        const combined = nodes[i] + nodes[i];
        const hash = crypto.createHash("sha256").update(combined).digest("hex");
        nextLevel.push(hash);
      }
    }

    nodes = nextLevel;
  }

  return nodes[0];
}

/**
 * Cria snapshot criptograficamente assinado com Merkle Root
 */
function createLedgerSnapshot() {
  if (!fs.existsSync(ledgerFilePath)) {
    throw new Error("Ledger inexistente.");
  }

  const content = fs.readFileSync(ledgerFilePath, "utf8");

  if (!content.trim()) {
    throw new Error("Ledger vazio. Snapshot não criado.");
  }

  const lines = content.trim().split("\n");
  const entries = lines.map(line => JSON.parse(line));

  const totalEntries = entries.length;
  const hashes = entries.map(entry => entry.hash);
  const lastEntry = entries[entries.length - 1];

  const finalHash = lastEntry.hash;
  const merkleRoot = calculateMerkleRoot(hashes);

  const snapshotData = {
    timestamp: new Date().toISOString(),
    totalEntries,
    finalHash,
    merkleRoot
  };

  const privateKey = fs.readFileSync(privateKeyPath, "utf8");

  const signer = crypto.createSign("RSA-SHA256");
  signer.update(JSON.stringify(snapshotData));
  signer.end();

  const signature = signer.sign(privateKey, "hex");

  const finalSnapshot = {
    ...snapshotData,
    signature
  };

  fs.writeFileSync(snapshotPath, JSON.stringify(finalSnapshot, null, 2));

  return finalSnapshot;
}

/**
 * Verifica assinatura do snapshot usando chave pública
 */
function verifySnapshotSignature() {
  if (!fs.existsSync(snapshotPath)) {
    return { valid: false, message: "Snapshot não encontrado." };
  }

  const snapshot = JSON.parse(fs.readFileSync(snapshotPath, "utf8"));
  const { signature, ...snapshotData } = snapshot;

  const publicKey = fs.readFileSync(publicKeyPath, "utf8");

  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(JSON.stringify(snapshotData));
  verifier.end();

  const isValid = verifier.verify(publicKey, signature, "hex");

  return {
    valid: isValid,
    message: isValid
      ? "Assinatura do snapshot válida."
      : "Assinatura do snapshot inválida."
  };
}

/**
 * Verifica se snapshot corresponde ao ledger atual
 */
function verifySnapshotConsistency() {
  if (!fs.existsSync(snapshotPath)) {
    return { valid: false, message: "Snapshot não encontrado." };
  }

  if (!fs.existsSync(ledgerFilePath)) {
    return { valid: false, message: "Ledger não encontrado." };
  }

  const snapshot = JSON.parse(fs.readFileSync(snapshotPath, "utf8"));
  const ledgerContent = fs.readFileSync(ledgerFilePath, "utf8");

  if (!ledgerContent.trim()) {
    return { valid: false, message: "Ledger vazio." };
  }

  const lines = ledgerContent.trim().split("\n");
  const entries = lines.map(line => JSON.parse(line));

  const currentTotalEntries = entries.length;
  const currentFinalHash = entries[entries.length - 1].hash;
  const currentMerkleRoot = calculateMerkleRoot(
    entries.map(entry => entry.hash)
  );

  const matches =
    snapshot.totalEntries === currentTotalEntries &&
    snapshot.finalHash === currentFinalHash &&
    snapshot.merkleRoot === currentMerkleRoot;

  return {
    valid: matches,
    message: matches
      ? "Snapshot consistente com o ledger atual."
      : "Snapshot NÃO corresponde ao ledger atual."
  };
}

/**
 * Verifica se snapshot existe
 */
function snapshotExists() {
  return fs.existsSync(snapshotPath);
}

/**
 * Retorna snapshot atual
 */
function getSnapshot() {
  if (!snapshotExists()) return null;
  return JSON.parse(fs.readFileSync(snapshotPath, "utf8"));
}

module.exports = {
  createLedgerSnapshot,
  verifySnapshotSignature,
  verifySnapshotConsistency,
  snapshotExists,
  getSnapshot
};