# 🛡️ Avenger Multiverse Hub

https://youtu.be/lVnIZk5o5Eg

Plataforma web interativa inspirada na era **Avengers: Doomsday** e no **Multiverso Cinematográfico da Marvel (MCU)**. O projeto reúne carrossel de trailers com análises e spoilers, catálogo de heróis organizado por equipes, linha temporal das fases do MCU, central de podcasts e vazamentos, painel de métricas, loja temática e um assistente virtual interativo (**IronBot**).

---

## ✨ Funcionalidades Principais

- **Carrossel Cinematográfico de Trailers (`/`)**
  - Reprodução automática de trailers em segundo plano via YouTube Embed.
  - Modal de exibição completa (*Watch Trailer*) e página dedicada (*Learn More* em `/trailer/:id`) com sinopse, alertas de spoilers e cenas-chave.
- **Catálogo de Heróis por Equipe (`/`, `/hero/:id`)**
  - Heróis organizados por formações do multiverso: *Novos Vingadores*, *Quarteto Fantástico*, *X-Men*, *Thunderbolts e Aliados* e *Antagonista* (Doutor Destino).
  - Busca dinâmica por nome do personagem ou ator.
  - Páginas individuais com animações de entrada customizadas por herói, barra de nível de força, habilidades, histórico de batalhas e batalha mais épica.
- **Linha Temporal Sagrada — Fases do MCU (`/map`)**
  - Banner temático em camadas com efeitos visuais e tipografia estilizada.
  - Linha do tempo interativa cobrindo da **Fase 1 à Fase 6** (*Saga do Infinito* e *Saga do Multiverso*), com cards alternados, períodos e resumos.
- **Podcast & Spoilers (`/#podcasts`)**
  - Lista de episódios com player interativo e visualizador de áudio animado.
  - Central de *Arquivos de Elite* com desbloqueio/codificação de spoilers e campo para envio de teorias.
- **IronBot (Assistente Flutuante)**
  - Botão flutuante com animação 3D simulando a abertura do capacete do Homem de Ferro com visual de nanotecnologia.
  - Chat interativo com respostas temáticas sobre o multiverso, Doutor Destino, Hulk, Vingadores e o Protocolo Doomsday.
- **Dashboard de Negócios (`/dashboard`)**
  - Painel de métricas financeiras (receita total, lucro líquido, fãs ativos, taxa de crescimento) e gráfico de projeção de receita.
- **Fan Store (`/shop`)**
  - Vitrine de produtos (HQs, canecas, bonés, camisetas e colecionáveis) integrada à API `/api/products`, com fallback local.
- **Blog, Live Podcast & Fan Chat (`/blog`) e Perfil (`/profile`)**
  - Área de notícias/teorias, transmissão de podcast e chat da comunidade, além de página de perfil do usuário.
- **Áudio em Transição de Rotas**
  - Reprodução automática de faixa de áudio nas mudanças de página (sujeita à política de autoplay do navegador).

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19** (`react`, `react-dom`) — Biblioteca principal de interface.
- **TypeScript** (`~5.8.2`) — Tipagem estática para componentes, dados e rotas.
- **Vite 6** (`vite`, `@vitejs/plugin-react`) — Bundler e servidor de desenvolvimento rápido.
- **React Router DOM 7** (`react-router-dom`) — Roteamento SPA (`/`, `/dashboard`, `/shop`, `/blog`, `/hero/:id`, `/trailer/:id`, `/map`, `/profile`).

### Estilização & Animações
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`) — Estilização utilitária com tema customizado (`doom-dark`, `doom-green`, `doom-accent`, `glass-morphism`).
- **Motion / Framer Motion** (`motion`, `framer-motion`) — Transições de página, efeitos de entrada dos heróis, abertura do capacete do IronBot e animações da timeline.
- **Lucide React** (`lucide-react`) — Conjunto de ícones vetoriais.
- **clsx & tailwind-merge** (`clsx`, `tailwind-merge`) — Composição condicional e mesclagem segura de classes CSS (`src/lib/utils.ts`).

### Visualização de Dados & Conteúdo
- **Recharts** (`recharts`) — Gráficos responsivos (`AreaChart`) no Dashboard.
- **React Markdown** (`react-markdown`) — Suporte à renderização de conteúdo em Markdown.

### Backend & Full-Stack
- **Node.js + Express 4** (`express`, `tsx`) — Servidor unificado na porta `3000` (`server.ts`) que serve os middlewares do Vite em desenvolvimento, arquivos estáticos em produção e endpoints REST (`/api/products`, `/api/metrics`, `/api/checkout`, `/api/email/send`).
- **Dotenv** (`dotenv`) — Gerenciamento de variáveis de ambiente.

---

## 📁 Estrutura do Projeto

```text
├── index.html                  # Ponto de entrada HTML
├── metadata.json               # Metadados e permissões da aplicação
├── package.json                # Dependências e scripts npm
├── server.ts                   # Servidor Express + integração Vite + rotas /api/*
├── vite.config.ts              # Configuração do Vite e Tailwind CSS
├── .env.example                # Modelo de variáveis de ambiente
└── src/
    ├── main.tsx                # Inicialização do React
    ├── index.css               # Tema global Tailwind v4 e utilitários visuais
    ├── constants.ts            # Dados de banners, heróis, episódios de podcast e spoilers
    ├── App.tsx                 # Layout, rotas, páginas, carrossel e IronBot
    ├── components/
    │   └── PodcastSpoilers.tsx # Seção interativa de podcasts e spoilers
    └── lib/
        └── utils.ts            # Utilitário `cn` (clsx + tailwind-merge)
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- **Node.js** (v18+ recomendado)
- **npm**

### Passo a passo

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Configure as variáveis de ambiente (opcional):**
   Copie o arquivo `.env.example` para `.env` e preencha as chaves desejadas caso utilize integrações externas:
   ```bash
   cp .env.example .env
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   A aplicação ficará disponível em `http://localhost:3000`.

### Outros Scripts Disponíveis

- **Verificar tipagem TypeScript:**
  ```bash
  npm run lint
  ```
- **Gerar build de produção:**
  ```bash
  npm run build
  ```
- **Pré-visualizar build:**
  ```bash
  npm run preview
  ```
- **Limpar pasta de build:**
  ```bash
  npm run clean
  ```

---

## 🔌 Endpoints da API (`server.ts`)

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/products` | Retorna a lista de produtos da loja |
| `GET` | `/api/metrics` | Retorna métricas financeiras e dados de vendas para o dashboard |
| `POST` | `/api/checkout` | Simula o processamento de pagamento de itens do carrinho |
| `POST` | `/api/email/send` | Simula o envio de e-mails pela API |
