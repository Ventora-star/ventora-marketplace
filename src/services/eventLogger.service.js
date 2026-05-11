const fs = require("fs");
const path = require("path");

const logFilePath = path.join(
  __dirname,
  "../../logs/events.log"
);

console.log("LOG FILE PATH REAL:", logFilePath);

function logEvent(event) {
  const entry = {
    ...event,
    timestamp: new Date().toISOString()
  };

  fs.appendFile(
    logFilePath,
    JSON.stringify(entry) + "\n",
    (err) => {
      if (err) {
        console.error("❌ ERRO AO ESCREVER LOG:", err);
      } else {
        console.log("✅ LOG GRAVADO EM ARQUIVO");
      }
    }
  );
}

module.exports = { logEvent };
