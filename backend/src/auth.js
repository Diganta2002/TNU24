import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "./db.js";

const router = express.Router();

function getJwtSecret() {
  return process.env.JWT_SECRET || "tripura-news-update-24-dev-secret-change-in-prod";
}

function getDeskPasscode(role) {
  return role === "admin"
    ? process.env.ADMIN_PASSCODE || "tripura24"
    : process.env.REPORTER_PASSCODE || "reporter24";
}

function signUserToken(user) {
  return jwt.sign(
    {
      sub: user.id,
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
  const rawUsername = String(req.body?.username || "").trim();
  const password = String(req.body?.password || "");
  const role = req.body?.role === "reporter" ? "reporter" : "admin";

  if (!rawUsername || !password) {
    return res.status(400).json({ ok: false, error: "Username and passcode are required" });
  }

  const normalized = rawUsername.toLowerCase();
  const roleAlias = `${normalized}-${role}`;
  let user = db
    .prepare(
      "SELECT id, username, display_name, role, password_hash FROM users WHERE (username = ? OR username = ?) AND role = ?"
    )
    .get(normalized, roleAlias, role);

  if (user) {
    const valid = bcrypt.compareSync(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ ok: false, error: "Incorrect passcode" });
    }
  } else {
    const deskPasscode = getDeskPasscode(role);
    if (password !== deskPasscode) {
      return res.status(401).json({ ok: false, error: "Incorrect passcode" });
    }
    const existingAnyRole = db
      .prepare("SELECT id FROM users WHERE username = ?")
      .get(normalized);
    const uniqueUsername = existingAnyRole ? roleAlias : normalized;
    const newId = `user-${Date.now()}`;
    const hash = bcrypt.hashSync(password, 10);
    db.prepare(
      "INSERT INTO users (id, username, display_name, role, password_hash) VALUES (?, ?, ?, ?, ?)"
    ).run(newId, uniqueUsername, rawUsername, role, hash);
    user = {
      id: newId,
      username: uniqueUsername,
      display_name: rawUsername,
      role
    };
  }

  const token = signUserToken(user);
  return res.json({
    ok: true,
    token,
    user: {
      id: user.id,
      username: user.username,
      displayName: user.display_name,
      role: user.role
    }
  });
});

router.get("/me", requireAuth(), (req, res) => {
  return res.json({
    ok: true,
    user: {
      id: req.user.sub,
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
