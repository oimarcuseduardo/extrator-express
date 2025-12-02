# Extract Express

API em Node.js que faz o crawling de uma página, baixa os PDFs encontrados e gera um único arquivo mesclado.

## Pré-requisitos
- Node.js 18+ e npm instalados.
- Acesso à internet para baixar dependências e arquivos.

## Instalação
```bash
npm install
```

## Como executar
```bash
npm run dev
```
A API inicia em `http://localhost:5550`.

### Rotas disponíveis
- `GET /health` – verifica se a API está online.
- `GET /download/:file` – download do arquivo presente em /temp.
- `POST /crawling` – corpo esperado:
  ```json
  {
    "url": "http://omnissolucoes.com/teste3"
  }
  ```
  A rota baixa todos os PDFs encontrados na página, salva-os em `temp/` e retorna o caminho do arquivo mesclado.

