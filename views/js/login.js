import { loginUsuario } from './services/api.js';

const formLogin = document.getElementById('form-login');
const erroEl = document.getElementById('mensagem-erro');

formLogin.addEventListener('submit', async (event) => {
  event.preventDefault();
  erroEl.textContent = '';

  const email = document.getElementById('email').value.trim();
  const senha = document.getElementById('senha').value;

  try {
    await loginUsuario(email, senha);
    window.location.href = './dashboard.html';
  } catch (error) {
    erroEl.textContent = error.message || 'Não foi possível iniciar sessão.';
  }
});
