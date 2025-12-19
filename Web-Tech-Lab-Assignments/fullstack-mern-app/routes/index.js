const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

router.get("/login", (req, res) => {
  res.render("site/login");
});

router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    req.flash("danger", "User with this email not present");
    return res.redirect("/login");
  }

  const validPassword = await bcrypt.compare(req.body.password, user.password);
  if (!validPassword) {
    req.flash("danger", "Invalid Password");
    return res.redirect("/login");
  }

  req.session.user = user;
  req.flash("success", "Logged in Successfully");
  res.redirect("/");
});

router.get("/register", (req, res) => {
  res.render("site/register");
});

router.get("/logout", (req, res) => {
  req.session.user = null;
  res.redirect("/login");
});

router.post("/register", async (req, res) => {
  const existingUser = await User.findOne({ email: req.body.email });
  if (existingUser) {
    req.flash("danger", "User with given email already registered");
    return res.redirect("/register");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(req.body.password, salt);

  const user = new User({
    name: req.body.name,
    email: req.body.email,
    password: hashedPassword,
    roles: ["customer"]
  });

  await user.save();
  req.flash("success", "Registration successful! Please login.");
  res.redirect("/login");
});

router.get("/contact-us", (req, res) => {
  res.render("site/contact", { layout: "layout" });
});

module.exports = router;
