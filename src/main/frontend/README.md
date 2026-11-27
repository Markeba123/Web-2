# Front-end — Markin´s (React + Vite + TypeScript)

```bash
npm install
npm run dev      # http://localhost:5173
```

O back-end Spring Boot deve estar rodando em http://localhost:8080.
Para apontar para outra URL, crie `.env` com `VITE_API_URL=http://servidor:8080/api`.

Estrutura: `pages/` (lógica de cada tela) · `components/` (List, Item e Form por entidade) ·
`services/api.ts` (Axios + token JWT) · `context/` (autenticação) · `types/` · `utils/`.
