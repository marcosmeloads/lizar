import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import app from "./src/app.js";
import { users } from "./src/routes/auth.routes.js";
import { auth } from "./src/config/auth.js";
// Limpa os usuários antes de cada teste
beforeEach(() => {
  users.length = 0;
});

// Teste 1: Login realizado com sucesso
test("Deve realizar login com credenciais válidas", async () => {

  const passwordHash = await bcrypt.hash("123456", 10);

  users.push({
    id: 1,
    email: "teste@gmail.com",
    passwordHash,
    role: "admin"
  });

  const response = await request(app)
    .post("/login")
    .send({
      email: "teste@gmail.com",
      senha: "123456"
    });

  assert.equal(response.status, 200);
  assert.ok(response.body.token);

  const decoded = jwt.verify(response.body.token, auth.secret);

  assert.equal(decoded.sub, "1");
  assert.equal(decoded.role, "admin");
});

// Teste 2: Senha incorreta
test("Deve rejeitar login com senha incorreta", async () => {

  const passwordHash = await bcrypt.hash("123456", 10);

  users.push({
    id: 1,
    email: "teste@gmail.com",
    passwordHash,
    role: "admin"
  });

  const response = await request(app)
    .post("/login")
    .send({
      email: "teste@gmail.com",
      senha: "senhaerrada"
    });

  assert.equal(response.status, 401);

  assert.deepEqual(response.body, {
    erro: "credenciais invalidas"
  });
});

// Teste 3: Usuário inexistente
test("Deve rejeitar login de usuário inexistente", async () => {

  const response = await request(app)
    .post("/login")
    .send({
      email: "inexistente@gmail.com",
      senha: "123456"
    });

  assert.equal(response.status, 401);
});

// Teste 4: Senha ausente
test("Deve rejeitar login sem senha", async () => {

  const response = await request(app)
    .post("/login")
    .send({
      email: "teste@gmail.com"
    });

  assert.equal(response.status, 401);
});