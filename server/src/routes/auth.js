import { Router } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import {
  clearAuthCookie,
  requireAuth,
  setAuthCookie,
  signToken,
} from "../middleware/auth.js";

const router = Router();

function validateEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

router.post("/register", async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body ?? {};

    if (!firstName?.trim() || !lastName?.trim()) {
      return res.status(400).json({ message: "First and last name are required." });
    }
    if (!validateEmail(email)) {
      return res.status(400).json({ message: "A valid email address is required." });
    }
    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      email: normalizedEmail,
      password: passwordHash,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
    });

    const token = signToken(user._id.toString());
    setAuthCookie(res, token);

    return res.status(201).json({ user: user.toSafeJSON() });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Could not create account." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (!validateEmail(email) || typeof password !== "string" || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = signToken(user._id.toString());
    setAuthCookie(res, token);

    return res.json({ user: user.toSafeJSON() });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Could not sign in." });
  }
});

router.post("/logout", (_req, res) => {
  clearAuthCookie(res);
  return res.status(204).send();
});

router.get("/me", requireAuth, (req, res) => {
  return res.json({ user: req.user.toSafeJSON() });
});

export default router;