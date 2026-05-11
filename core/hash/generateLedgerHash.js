const crypto = require("crypto");

/**
 * Gera a canonical_string obedecendo o protocolo Ventora v1
 */
function generateCanonicalString(entry) {
  if (!entry) {
    throw new Error("Ledger entry é obrigatório.");
  }

  const { id, entryType, timestamp, payload, previousHash } = entry;

  if (!id || !entryType || !timestamp) {
    throw new Error("Campos obrigatórios ausentes na ledger entry.");
  }

  const canonicalObject = {
    id,
    entryType,
    timestamp,
    payload,
    previousHash: previousHash ?? null
  };

  return JSON.stringify(canonicalObject);
}

/**
 * Gera o hash SHA-256 da ledger entry
 */
function generateLedgerHash(entry) {
  const canonicalString = generateCanonicalString(entry);

  const hash = crypto
    .createHash("sha256")
    .update(canonicalString, "utf8")
    .digest("hex");

  return hash;
}

module.exports = {
  generateCanonicalString,
  generateLedgerHash
};