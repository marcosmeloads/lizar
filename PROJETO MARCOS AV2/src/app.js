import express from "express";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    ok: true,
    mensagem: "servidor rodando"
  });
});  

app.use(authRoutes);

export default app;