import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "./db.js";

const router = express.Router();

function getJwtSecret() {
  return process.env.JWT_SECRET || "tripura-news-update-24-dev-secret-change-in-prod";
}

function normalizePhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length > 10 && digits.startsWith("91")) {
    return digits.slice(-10);
  }
  return digits;
}

function signUserToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      phone: user.phone,
      username: user.username,
      displayName: user.display_name,
      role: user.role
    },
    getJwtSecret(),
    { expiresIn: "12h" }
  );
}

export function requireAuth(allowedRoles = []) {
  return (req, res, next) => {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
    if (!token) {
      return res.status(401).json({ ok: false, error: "Authentication required" });
    }
    try {
      const payload = jwt.verify(token, getJwtSecret());
      if (allowedRoles.length > 0 && !allowedRoles.includes(payload.role)) {
        return res.status(403).json({ ok: false, error: "Forbidden for this role" });
      }
      req.user = payload;
      return next();
    } catch {
      return res.status(401).json({ ok: false, error: "Invalid or expired session" });
    }
  };
}

router.post("/login", (req, res) => {
  const phone = normalizePhone(req.body?.phone ?? req.body?.username);
  const password = String(req.body?.password || "");
  const role = req.body?.role === "reporter" ? "reporter" : "admin";

  if (phone.length < 6 || !password) {
    return res
      .status(400)
      .json({ ok: false, error: "Valid phone number and password are required" });
  }

  const user = db
    .prepare(
      "SELECT id, username, phone, display_name, role, password_hash FROM users WHERE phone = ? AND role = ?"
    )
    .get(phone, role);

  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ ok: false, error: "Invalid registered phone number or password" });
  }

  const token = signUserToken(user);
  return res.json({
    ok: true,
    token,
    user: {
      id: user.id,
      phone: user.phone,
      username: user.username,
      displayName: user.display_name,
      role: user.role
    }
  });
});

router.post("/register-reporter", requireAuth(["admin"]), (req, res) => {
  const name = String(req.body?.name || "").trim();
  const phone = normalizePhone(req.body?.phone);
  const password = String(req.body?.password || "");

  if (!name || phone.length < 6 || password.length < 4) {
    return res.status(400).json({
      ok: false,
      error: "Name, valid phone number, and password (min 4 chars) are required"
    });
  }

  const existing = db
    .prepare("SELECT id FROM users WHERE phone = ? AND role = 'reporter'")
    .get(phone);
  if (existing) {
    return res.status(409).json({ ok: false, error: "A reporter with this phone number is already registered" });
  }

  const id = `user-${Date.now()}`;
  const username = `rep-${phone}`;
  const hash = bcrypt.hashSync(password, 10);
  db.prepare(
    "INSERT INTO users (id, username, phone, display_name, role, password_hash) VALUES (?, ?, ?, ?, 'reporter', ?)"
  ).run(id, username, phone, name, hash);

  return res.status(201).json({
    ok: true,
    reporter: { id, name, phone }
  });
});

router.get("/me", requireAuth(), (req, res) => {
  return res.json({
    ok: true,
    user: {
      id: req.user.sub,
      phone: req.user.phone,
      username: req.user.username,
      displayName: req.user.displayName,
      role: req.user.role
    }
  });
});

router.post("/logout", (_req, res) => {
  return res.json({ ok: true });
});

export default router;
