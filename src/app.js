const express = require("express");
const app = express();

app.use(express.json());

const ledgerRoutes = require("./routes/ledger.routes");
app.use("/ledger", ledgerRoutes);

app.get("/teste", (req, res) => {
  res.send("API funcionando");
});

module.exports = app;