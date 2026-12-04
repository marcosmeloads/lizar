import express from "express";
import authRoutes from "./routes/auth.routes.js";
const app = express();
app.use(express.json());
app.get("/", (req, res) => res.json({ ok: true, mensagem: "servidor rodando" }));
app.use(authRoutes);
app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
