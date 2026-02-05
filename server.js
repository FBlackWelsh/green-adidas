const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static assets
app.use(express.static(path.join(__dirname, "public"), {
  maxAge: "30d"
}));

// Routes
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/feedback", (req, res) => {
  res.render("feedback");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
