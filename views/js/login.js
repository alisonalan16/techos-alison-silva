const form = document.getElementById('form-login');
const emailInput = document.getElementById('email');
const senhaInput = document.getElementById('senha');
const erroEl = document.getElementById('mensagem-erro');

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  erroEl.textContent = '';

  const email = emailInput.value.trim();
  const senha = senhaInput.value;

  const botao = form.querySelector('button[type="submit"]');
  if (botao) {
    botao.disabled = true;
    botao.textContent = 'A entrar...';
  }

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, senha })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data.sucesso) {
      erroEl.textContent = data.mensagem || 'E-mail ou palavra-passe inválidos.';
      return;
    }

    if (data.dados?.token) {
      localStorage.setItem('token', data.dados.token);
    }
    if (data.dados?.usuario) {
      localStorage.setItem('usuario', JSON.stringify(data.dados.usuario));
    }

    window.location.href = './index.html';
  } catch (err) {
    console.error('Erro ao ligar à API:', err);
    erroEl.textContent = 'Não foi possível ligar ao servidor.';
  } finally {
    if (botao) {
      botao.disabled = false;
      botao.textContent = 'Entrar';
    }
  }
});
