const express = require("express");
const fs = require("fs");
const path = require("path");

const { verifyLedgerIntegrity } = require("../services/ledgerIntegrity.service");
const {
  getSnapshot,
  snapshotExists,
  verifySnapshotSignature,
  verifySnapshotConsistency
} = require("../services/ledgerSnapshot.service");

const router = express.Router();

const ledgerFilePath = path.join(__dirname, "../../logs/ledger.log");

/**
 * GET /ledger/status
 * Retorna resumo do estado atual do ledger
 */
router.get("/status", (req, res) => {
  if (!fs.existsSync(ledgerFilePath)) {
    return res.json({
      totalEntries: 0,
      finalHash: null
    });
  }

  const content = fs.readFileSync(ledgerFilePath, "utf8");

  if (!content.trim()) {
    return res.json({
      totalEntries: 0,
      finalHash: null
    });
  }

  const lines = content.trim().split("\n");
  const lastEntry = JSON.parse(lines[lines.length - 1]);

  res.json({
    totalEntries: lines.length,
    finalHash: lastEntry.hash
  });
});

/**
 * GET /ledger/verify
 * Verifica integridade estrutural e assinaturas do ledger
 */
router.get("/verify", (req, res) => {
  const result = verifyLedgerIntegrity();
  res.json(result);
});

/**
 * GET /ledger/snapshot
 * Retorna snapshot atual
 */
router.get("/snapshot", (req, res) => {
  if (!snapshotExists()) {
    return res.status(404).json({
      message: "Snapshot não encontrado."
    });
  }

  const snapshot = getSnapshot();
  res.json(snapshot);
});

/**
 * GET /ledger/snapshot/verify
 * Verifica assinatura do snapshot via chave pública
 */
router.get("/snapshot/verify", (req, res) => {
  const result = verifySnapshotSignature();
  res.json(result);
});

/**
 * GET /ledger/snapshot/consistency
 * Verifica se snapshot corresponde ao ledger atual
 */
router.get("/snapshot/consistency", (req, res) => {
  const result = verifySnapshotConsistency();
  res.json(result);
});

module.exports = router;