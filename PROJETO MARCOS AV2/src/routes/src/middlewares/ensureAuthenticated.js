import cors from "cors"; 
app.use(cors({origin: "http://localhost:5173",methods: ["GET", "POST", "PUT", "DELETE"],
allowedHeaders: ["Content-Type", "Authorization"]
}));

import jwt from "jsonwebtoken";
import { auth } from "../config/auth.js";
export function ensureAuthenticated(req, res, next) {
const [scheme, token, extra] = (req.headers.authorization ?? "").split(" ");
if (scheme !== "Bearer" || !token || extra)
return res.status(401).json({ erro: "Token ausente ou malformado" });
try {
const decoded = jwt.verify(token, auth.secret, { algorithms: ["HS256"] });
if (typeof decoded !== "object" || !decoded.sub) throw new Error();
req.user = { id: decoded.sub, role: decoded.role };
return next();
} catch {
return res.status(401).json({ erro: "Token inválido ou expirado" });
}
}

import { Router } from "express";
import { ensureAuthenticated } from "../middlewares/ensureAuthenticated.js";
const router = Router();
router.get("/perfil", ensureAuthenticated,
(req, res) => res.json({ id: req.user.id }));
router.use(ensureAuthenticated) 
roles.includes(req.user.role) ? next()
: res.status(403).json({ erro: "Acesso negado" });
router.delete("/usuarios/:id", ensureAuthenticated,
authorize("admin"), (req, res) => res.sendStatus(204));

export const authorize = (...roles) => (req, res, next) =>
roles.includes(req.user.role) ? next()
: res.status(403).json({ erro: "Acesso negado" });
router.delete("/usuarios/:id", ensureAuthenticated,
authorize("admin"), (req, res) => res.sendStatus(204));


