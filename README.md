# Markin´s — Loja de Armas (Desenvolvimento Web II)

Evolução do projeto-base (Web-2) para a loja de armas do **Armas-Web**, agora com
Spring Boot + React, autenticação JWT e banco H2.

## Como rodar

**Back-end** (Java 21 + Maven), na raiz do projeto:
```bash
./mvnw spring-boot:run            # http://localhost:8080   (H2 em ./database.db)
```
Console do H2: http://localhost:8080/h2-console  (JDBC URL `jdbc:h2:file:./database.db`, user `sa`, senha vazia)

PostgreSQL (opcional): crie o banco `markins` e rode com
`./mvnw spring-boot:run -Dspring-boot.run.profiles=postgres`.

**Front-end** (Node 20+):
```bash
cd src/main/frontend
npm install
npm run dev                       # http://localhost:5173
```

**Login inicial:** `admin` / `admin123` (criado automaticamente; troque via `APP_ADMIN_PASSWORD`).
Defina `APP_JWT_SECRET` (≥ 32 caracteres) fora do ambiente de desenvolvimento.

## Modelo

| Entidade | Origem | Observações |
|---|---|---|
| `Usuario` | N1 | nome, username, senha (BCrypt, oculta no JSON), email, **cpf**, **idade ≥ 18** (do Armas-Web), N:N com `Permissao` |
| `Permissao` | N1 | `ADMIN`, `CLIENTE` |
| `ArmaFogo` | N1 (entidade própria) | nome, preço, qtdEstoque |
| `ArmaBranca` | N2 | idem (do Armas-Web) |
| `Pedido` | N2 | N:1 `Usuario` (cliente), 1:N `ItemPedido`, status ABERTO/FINALIZADO/CANCELADO |
| `ItemPedido` | N2 | N:1 `Pedido`, N:1 `ArmaFogo` **ou** `ArmaBranca`, quantidade, preço no momento da compra |

## Regras de negócio (camada `service`)
- Usuário: maior de 18 anos, CPF com 11 dígitos, username/CPF únicos, senha ≥ 6 com hash.
- Armas: nome obrigatório, preço > 0, estoque ≥ 0.
- Itens: valida estoque, baixa ao adicionar, devolve ao editar/remover; só em pedidos ABERTOS.
- Pedido: finalizar exige itens; cancelar/excluir pedido aberto devolve estoque; finalizados não são excluídos.

## Segurança
`POST /api/auth/login` devolve um JWT; todas as demais rotas `/api/**` exigem `Authorization: Bearer <token>`.
`ADMIN`: tudo. `CLIENTE`: consulta o catálogo e gerencia apenas os próprios pedidos/itens.
No React, `ProtectedRoute` redireciona para `/login` e restringe Usuários/Permissões a ADMIN.

## Endpoints
`/api/usuarios` · `/api/permissoes` · `/api/armas-fogo` · `/api/armas-brancas` · `/api/pedidos` · `/api/itens-pedido`
(GET, GET/{id}, POST, PUT/{id}, DELETE/{id}) · `/api/auth/login`
