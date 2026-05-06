const express = require("express");
const { body, validationResult } = require("express-validator");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const router = express.Router();

const createToken = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET);

const toAuthResponse = (user) => {
  const safeUser = user.toObject();
  delete safeUser.password;
  return {
    user: safeUser,
    token: createToken(user),
  };
};

// Register
router.post(
  "/register",
  [
    body("username").isLength({ min: 3 }),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { username, email, password } = req.body;
      const user = new User({ username, email, password });
      await user.save();
      res.status(201).send(toAuthResponse(user));
    } catch (e) {
      if (e.code === 11000) {
        res.status(400).send({ error: "Username or email already exists" });
      } else {
        res.status(400).send({ error: e.message });
      }
    }
  },
);

// Login
router.post(
  "/login",
  [body("email").isEmail(), body("password").exists()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).send({ error: "Invalid credentials" });
      }
      res.send(toAuthResponse(user));
    } catch (e) {
      res.status(400).send({ error: e.message });
    }
  },
);

module.exports = router;
