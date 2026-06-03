# Desafios React UNIESP

Projeto com os 5 desafios principais + o desafio bônus (useEffect, json-server e Axios).

## Desafios incluídos

1. **MensagemAoAbrir** — `useEffect` (console.log + alert ao abrir)
2. **Subindo o json-server** — back-end fake em `data/db.json`
3. **ListaProdutos** — `axios.get` (GET)
4. **CadastrarTarefa** — `axios.post` (POST)
5. **RemoverProduto** — `axios.delete` (DELETE) dentro do ListaProdutos
6. **Bônus: ListaRecados** — CRUD completo (GET + POST + DELETE) com CSS Modules

## Como rodar

Esse projeto precisa de **dois terminais** rodando ao mesmo tempo.

**Terminal 1 (front-end):**

```bash
npm install
npm run dev
```

**Terminal 2 (servidor fake / json-server):**

```bash
npm run server
```

O front-end abre em `http://localhost:5173` e a API em `http://localhost:3001`.

Para testar a API direto no navegador:
- `http://localhost:3001/produtos`
- `http://localhost:3001/tarefas`
- `http://localhost:3001/recados`

## Tecnologias

- React
- Vite
- Axios (GET, POST, DELETE)
- json-server
- CSS Modules
