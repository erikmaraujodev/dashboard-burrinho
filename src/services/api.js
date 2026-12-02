const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const api = {
  get: (endpoint) => request(endpoint, "GET"),
  post: (endpoint, dados) => request(endpoint, "POST", dados),
  put: (endpoint, dados) => request(endpoint, "PUT", dados),
  delete: (endpoint) => request(endpoint, "DELETE"),
};

// A API responde sempre { status: "success" | "error", message?, dados? }.
// Quando algo dá errado, lança um Error com a mensagem da API para a tela mostrar.
async function request(endpoint, method, dados = null) {
  const config = {
    method,
    headers: { "Content-Type": "application/json" },
  };

  if (dados) {
    config.body = JSON.stringify(dados);
  }

  let response;
  try {
    response = await fetch(`${API_URL}${endpoint}`, config);
  } catch {
    throw new Error(
      "Não foi possível conectar à API. Confira se ela está no ar e se o VITE_API_URL está correto."
    );
  }

  if (response.status === 204) {
    return null;
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Corpo que não é JSON (por exemplo, erro do PHP em HTML)
  }

  if (!response.ok || data?.status === "error") {
    throw new Error(data?.message || `Erro na requisição (${response.status}).`);
  }
  if (!data) {
    throw new Error("A API devolveu uma resposta inválida.");
  }

  return data;
}

export default api;
