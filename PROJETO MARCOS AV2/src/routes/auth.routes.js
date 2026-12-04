import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { auth } from "../config/auth.js";
const router = express.Router();
export const users = [];
router.post("/login", async (req, res) => {
  const { email, senha } = req.body ?? {};
  const user = users.find((u) => u.email === email);
  const ok = user && typeof senha === "string" && (await bcrypt.compare(senha, user.passwordHash));
  if (!ok) return res.status(401).json({ erro: "credenciais invalidas" });
  const token = jwt.sign({ role: user.role }, auth.secret, { subject: String(user.id), expiresIn: "1h" });
  res.json({ token });
});
export default router;
