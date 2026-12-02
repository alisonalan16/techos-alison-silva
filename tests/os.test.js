const test = require('node:test');
const assert = require('node:assert');

const BASE_URL = process.env.API_URL || 'http://localhost:3000/api';

test('Deve bloquear GET /api/os sem token JWT (HTTP 401)', async () => {
  const res = await fetch(`${BASE_URL}/os`);
  assert.strictEqual(res.status, 401);
});

test('Deve rejeitar POST /api/login com credenciais inválidas (HTTP 401)', async () => {
  const res = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'usuario.invalido@techos.com',
      senha: 'senha_incorreta'
    })
  });
  assert.strictEqual(res.status, 401);
});

test('Deve autenticar usuário válido e listar /api/os com Bearer token (HTTP 200)', async () => {
  const loginRes = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: process.env.TEST_USER_EMAIL || 'admin@techos.com',
      senha: process.env.TEST_USER_PASSWORD || '123456'
    })
  });

  assert.strictEqual(loginRes.status, 200);
  const loginBody = await loginRes.json();
  const token = loginBody.dados?.token;
  assert.ok(token, 'O login deve retornar um token JWT em dados.token');

  const osRes = await fetch(`${BASE_URL}/os`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  assert.strictEqual(osRes.status, 200);
});
