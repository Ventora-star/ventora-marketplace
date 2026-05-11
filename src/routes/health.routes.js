const express = require("express");
const router = express.Router();

const { logAction } = require("../services/actionLogger.service");
const { logDecision } = require("../services/decisionLogger.service");

router.get("/health", (req, res) => {
  // ação
  logAction({
    type: "HEALTH_CHECK",
    actorType: "system",
    actorId: "api"
  });

  // decisão
  logDecision({
    decisionType: "SERVICE_OK",
    madeBy: "system",
    reason: "API respondeu corretamente"
  });

  res.status(200).json({
    status: "ok",
    service: "Ventora Marketplace API",
    timestamp: new Date()
  });
});

module.exports = router;
