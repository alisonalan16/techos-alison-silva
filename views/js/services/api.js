const API_BASE_URL = 'http://localhost:3000/api';

function getAuthHeaders() {
  const token = localStorage.getItem('techos_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

async function handleResponse(response, fallbackMessage) {
  const data = await response.json();
  if (!response.ok || data.sucesso === false) {
    throw new Error(data.mensagem || fallbackMessage);
  }
  return data.dados ?? data;
}

export async function loginUsuario(email, senha) {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha })
  });

  const dados = await handleResponse(response, 'Falha na autenticação.');
  if (dados?.token) {
    localStorage.setItem('techos_token', dados.token);
  }
  return dados;
}

export async function listarOrdensServico() {
  const response = await fetch(`${API_BASE_URL}/os`, {
    method: 'GET',
    headers: getAuthHeaders()
  });
  return handleResponse(response, 'Erro ao listar ordens de serviço.');
}

export async function buscarOrdemServicoPorId(id) {
  const response = await fetch(`${API_BASE_URL}/os/${id}`, {
    method: 'GET',
    headers: getAuthHeaders()
  });
  return handleResponse(response, 'Erro ao buscar ordem de serviço.');
}

export async function criarOrdemServico(payload) {
  const response = await fetch(`${API_BASE_URL}/os`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  return handleResponse(response, 'Erro ao criar ordem de serviço.');
}

export async function atualizarOrdemServico(id, payload) {
  const response = await fetch(`${API_BASE_URL}/os/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  return handleResponse(response, 'Erro ao atualizar ordem de serviço.');
}

export async function removerOrdemServico(id) {
  const response = await fetch(`${API_BASE_URL}/os/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  return handleResponse(response, 'Erro ao remover ordem de serviço.');
}
