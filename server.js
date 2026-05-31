const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

let up = true;

app.get("/ping", (req, res) => {
  if (up) {
    res.status(200).send("pong");
    console.log("Received ping, responded with pong");
  } else {
    res.status(503).send("Service Unavailable -- MAINTENANCE");
  }
});

app.get("/toggle", (req, res) => {
  const password = req.query.password;

  if (password === "akbanana7") {
    up = !up;
    return res.status(200).send("toggled");
  }

  console.log("Unauthorized toggle attempt");
  res.status(403).send("Forbidden");
});

const port = 8080;

app.listen(port, "0.0.0.0", () => {
  console.log(`HTTP server running on http://0.0.0.0:${port}`);
});