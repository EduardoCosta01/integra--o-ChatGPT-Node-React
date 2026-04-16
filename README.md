# Integração ChatGPT — Node.js + React

## Resumo da aplicação

Este projeto é um **chat simples inspirado no ChatGPT**: o usuário digita mensagens na interface web e recebe respostas geradas pela **API da OpenAI**. O **frontend** (React) envia o texto para o **backend** (Express em Node.js), que chama o modelo configurado e devolve a resposta para ser exibida no histórico da conversa.

- **Interface:** React (Create React App), com área de mensagens e menu lateral.
- **API:** Express com CORS, rota `POST /api/prompt` e integração com o SDK oficial da OpenAI.
- **Fluxo:** navegador (porta padrão `3000`) → servidor local (`3001`) → OpenAI → texto de volta ao chat.

Ideal para estudo de integração **front + back + IA** (por exemplo, trilhas como a DIO).

## Estrutura do repositório

| Pasta    | Função |
| -------- | ------ |
| `web/`   | Aplicação React (UI do chat) |
| `server/` | API Node.js / Express |

## Pré-requisitos

- [Node.js](https://nodejs.org/) (npm incluso)
- Conta OpenAI com chave de API (`sk-...`)

## Configuração

Na pasta **`server`**, crie ou edite o arquivo **`.env`**:

```env
OPEN_AI_KEY=sua_chave_aqui
```

Opcional: `PORT=3001` (é o padrão usado pelo código quando a variável não existe).

> Não commite o `.env`; ele já está listado no `.gitignore`.

## Como executar

É preciso **dois terminais** (backend e frontend ao mesmo tempo).

**1. Servidor (API)**

```bash
cd server
npm install
npm start
```

**2. Interface (React)**

```bash
cd web
npm install
npm start
```

Abra o app em **http://localhost:3000**. A API deve estar em **http://localhost:3001**.

## Scripts úteis

| Onde   | Comando        | Descrição |
| ------ | -------------- | --------- |
| `web`  | `npm run build` | Gera build de produção em `web/build` |
| `server` | `npm start`   | Sobe a API com `node --watch` (reinicia ao editar arquivos) |

## Stack principal

- **Frontend:** React, Axios  
- **Backend:** Express, `openai`, `dotenv`, `cors`

---

*Projeto de aprendizado — integração entre interface React, API Node e modelos da OpenAI.*
