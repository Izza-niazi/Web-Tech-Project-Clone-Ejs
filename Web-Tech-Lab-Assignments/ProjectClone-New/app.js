const express = require("express");
const path = require("path");

const app = express();
const PORT = 3001;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index", { title: "Library — Home", currentPage: "home" });
});

app.get("/contact", (req, res) => {
  res.render("contact", {
    title: "Contact Us - Library",
    currentPage: "contact",
    includeBootstrap: true,
    includeContactCSS: true,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
