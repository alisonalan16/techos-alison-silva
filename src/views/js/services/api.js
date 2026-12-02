const API_BASE_URL = 'http://localhost:3000/api';

function getAuthHeaders() {
  const token = localStorage.getItem('techos_token');
  const headers = {
    'Content-Type': 'application/json'
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export async function loginUsuario(email, senha) {
  try {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, senha })
    });

    const data = await response.json();
    if (!response.ok || !data.sucesso) {
      throw new Error(data.mensagem || 'Falha no login.');
    }

    if (data.dados?.token) {
      localStorage.setItem('techos_token', data.dados.token);
    }

    return data.dados;
  } catch (error) {
    throw error;
  }
}

export async function listarOrdensServico() {
  try {
    const response = await fetch(`${API_BASE_URL}/os`, {
      method: 'GET',
      headers: getAuthHeaders()
    });

    const data = await response.json();
    if (!response.ok || !data.sucesso) {
      throw new Error(data.mensagem || 'Erro ao carregar ordens de serviço.');
    }

    return data.dados;
  } catch (error) {
    throw error;
  }
}

export async function criarOrdemServico(payload) {
  try {
    const response = await fetch(`${API_BASE_URL}/os`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok || !data.sucesso) {
      throw new Error(data.mensagem || 'Erro ao criar ordem de serviço.');
    }

    return data.dados;
  } catch (error) {
    throw error;
  }
}

export async function atualizarOrdemServico(id, payload) {
  try {
    const response = await fetch(`${API_BASE_URL}/os/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok || !data.sucesso) {
      throw new Error(data.mensagem || 'Erro ao atualizar ordem de serviço.');
    }

    return data.dados;
  } catch (error) {
    throw error;
  }
}
