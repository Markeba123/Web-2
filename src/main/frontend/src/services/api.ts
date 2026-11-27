import axios from "axios";

// Cliente HTTP único da aplicação. O back-end (Spring Boot) roda em :8080
// e libera o front-end (:5173) com @CrossOrigin + CORS.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8080/api",
});

// Anexa o token JWT em toda requisição
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Token expirado/inválido: limpa a sessão e volta para o login
api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    const ehLogin = String(erro.config?.url ?? "").includes("/auth/login");
    if (erro.response?.status === 401 && !ehLogin) {
      localStorage.removeItem("token");
      localStorage.removeItem("sessao");
      window.location.href = "/login";
    }
    return Promise.reject(erro);
  },
);

export default api;
