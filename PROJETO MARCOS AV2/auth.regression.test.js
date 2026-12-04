import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import bcrypt from "bcrypt";
import app from "./src/app.js";
import { users } from "./src/routes/auth.routes.js";

// Cria um usuario fixo pra regressao
const senhaHash = await bcrypt.hash("123456", 10);
users.push({ id: 1, email: "regressao@teste.com", passwordHash: senhaHash, role: "user" });

test("Regressao: login valido continua funcionando", async () => {
  const res = await request(app).post("/login").send({
    email: "regressao@teste.com",
    senha: "123456"
  });
  assert.equal(res.status, 200);
  assert.ok(res.body.token);
});

test("Regressao: login invalido continua sendo rejeitado", async () => {
  const res = await request(app).post("/login").send({
    email: "regressao@teste.com",
    senha: "errada"
  });
  assert.equal(res.status, 401);
  assert.deepEqual(res.body, { erro: "credenciais invalidas" });
});

test("Regressao: login com email inexistente continua sendo rejeitado", async () => {
  const res = await request(app).post("/login").send({
    email: "naoexiste@teste.com",
    senha: "123456"
  });
  assert.equal(res.status, 401);
});