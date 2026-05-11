const { registerLedgerEntry } = require("./ledger.service");

function logAction(actionData) {
  return registerLedgerEntry("ACTION", actionData);
}

module.exports = { logAction };