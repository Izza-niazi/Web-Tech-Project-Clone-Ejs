var express = require("express");
var router = express.Router();
var User = require("../../models/User");
const bcrypt = require("bcryptjs");

router.post("/create-admin", async function (req, res, next) {
  try {
    let user = await User.findOne({ email: req.body.email });
    if (user) {
      return res.status(400).json({
        error: "User with this email already exists",
      });
    }

    if (!req.body.name || !req.body.email || !req.body.password) {
      return res.status(400).json({
        error: "Name, email, and password are required",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    user = new User({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
      roles: ["admin"],
    });

    await user.save();

    return res.status(201).json({
      message: "Admin user created successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        roles: user.roles,
      },
    });
  } catch (err) {
    console.error("Error creating admin user:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
