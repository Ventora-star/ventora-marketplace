const fs = require("fs");
const path = require("path");

const logFilePath = path.join(__dirname, "..", "logs", "decisions.log");

function logDecision(decision) {
  const entry = {
    ...decision,
    timestamp: new Date().toISOString()
  };

  fs.appendFileSync(
    logFilePath,
    JSON.stringify(entry) + "\n"
  );

  console.log("[DECISION]", entry);
}

module.exports = {
  logDecision
};
