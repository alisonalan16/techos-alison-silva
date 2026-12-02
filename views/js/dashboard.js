import {
  listarOrdensServico,
  criarOrdemServico,
  atualizarOrdemServico
} from './services/api.js';

const listaEl = document.getElementById('lista-os');
const formEl = document.getElementById('form-os');
const feedbackEl = document.getElementById('feedback');
const btnLogout = document.getElementById('btn-logout');

function garantirSessao() {
  const token = localStorage.getItem('techos_token');
  if (!token) {
    window.location.href = './login.html';
    return false;
  }
  return true;
}

function renderizarOrdens(ordens = []) {
  if (!Array.isArray(ordens) || ordens.length === 0) {
    listaEl.innerHTML = '<tr><td colspan="4">Sem ordens de serviço registadas.</td></tr>';
    return;
  }

  listaEl.innerHTML = ordens.map((os) => {
    const estadoClasse = String(os.status || 'aberta').toLowerCase();
    return `
      <tr>
        <td>#${os.id}</td>
        <td>${os.cliente_id ?? os.cliente ?? '-'}</td>
        <td><span class="badge ${estadoClasse}">${os.status}</span></td>
        <td>
          <button
            type="button"
            class="btn-concluir"
            data-id="${os.id}"
            aria-label="Marcar ordem de serviço ${os.id} como concluída"
            style="width:auto;margin-top:0;padding:0.35rem 0.7rem;"
          >
            Concluir
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

async function carregarOrdens() {
  try {
    const ordens = await listarOrdensServico();
    renderizarOrdens(ordens);
  } catch (error) {
    feedbackEl.textContent = error.message;
  }
}

formEl?.addEventListener('submit', async (event) => {
  event.preventDefault();
  feedbackEl.textContent = '';

  const payload = {
    cliente_id: Number(document.getElementById('cliente_id').value),
    equipamento_id: Number(document.getElementById('equipamento_id').value),
    descricao_defeito: document.getElementById('descricao_defeito').value.trim()
  };

  try {
    await criarOrdemServico(payload);
    formEl.reset();
    feedbackEl.textContent = 'Ordem de serviço criada com sucesso.';
    await carregarOrdens();
  } catch (error) {
    feedbackEl.textContent = error.message;
  }
});

listaEl?.addEventListener('click', async (event) => {
  const botao = event.target.closest('.btn-concluir');
  if (!botao) return;

  const id = botao.dataset.id;
  try {
    await atualizarOrdemServico(id, { status: 'CONCLUIDA' });
    feedbackEl.textContent = `OS #${id} atualizada para CONCLUIDA.`;
    await carregarOrdens();
  } catch (error) {
    feedbackEl.textContent = error.message;
  }
});

btnLogout?.addEventListener('click', () => {
  localStorage.removeItem('techos_token');
  window.location.href = './login.html';
});

if (garantirSessao()) {
  carregarOrdens();
}
