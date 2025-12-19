const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  const user = req.session.user;
  res.render("site/myaccount", {
    user,
    isAdmin: user.roles && user.roles.includes("admin")
  });
});

module.exports = router;
