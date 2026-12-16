# Gestão de Funcionários — Dashboard Web

> **Deploy ao vivo (Vercel):** [https://gestao-funcionarios-ebon.vercel.app/login](https://gestao-funcionarios-ebon.vercel.app/login)
>
> **Guia de estudo / Glossário técnico:** veja [`DICIONARIO.md`](./DICIONARIO.md) para explicações diretas de todos os termos, hooks e decisões técnicas usadas no projeto.

Aplicação web desenvolvida em **React 19 + TypeScript + Vite** consumindo integralmente a API pública [DummyJSON](https://dummyjson.com/users?limit=0) para visualização de indicadores demográficos, gráficos interativos, listagem em tabela com 11 colunas separadas, pesquisa e filtros simultâneos sincronizados na URL, modo escuro All Black, PWA instalável e detalhes completos (modal e página dedicada) otimizados para desktop, tablet e celular.

---

## Prévia da aplicação

### Fluxo completo (Login → Dashboard → Modo All Black → Filtros → Detalhes)

![Demonstração completa da aplicação Gestão de Funcionários](./docs/screenshots/demo.gif)

### Capturas de tela

| Tela | Captura |
| --- | --- |
| **Login** | ![Tela de Login](./docs/screenshots/login.png) |
| **Dashboard e Gráficos (Modo Claro)** | ![Dashboard e Gráficos no Modo Claro](./docs/screenshots/dashboard-light.png) |
| **Dashboard e Gráficos (Modo All Black)** | ![Dashboard e Gráficos no Modo All Black](./docs/screenshots/dashboard-dark.png) |
| **Tabela de 11 Colunas, Pesquisa e Filtros Ativos** | ![Tabela de Funcionários com 11 Colunas e Filtros Ativos](./docs/screenshots/table-filters.png) |
| **Detalhes do Funcionário (Cartão Mascarado)** | ![Modal de Detalhes do Funcionário](./docs/screenshots/details-modal.png) |
| **Visão Mobile (All Black)** | <img src="./docs/screenshots/mobile-view.png" alt="Visão Mobile Responsiva no Modo All Black" width="280" /> |

---

## Tecnologias escolhidas e por quê

- **React 19 + TypeScript + Vite:** React pela componentização e ecossistema consolidado; TypeScript para detectar erros de tipagem nos campos da API antes da execução; Vite pela rapidez no servidor local e no build de produção.
- **React Router DOM:** controle de navegação entre `/login`, `/dashboard` e `/users/:id` com rotas protegidas e sincronização dos filtros na URL (`useSearchParams`).
- **Recharts:** biblioteca de gráficos construída especificamente para React, permitindo criar um componente isolado para cada gráfico (pizza para proporção por sexo, barras horizontais para empresas e barras para média de idade por sexo), com cross-filtering e tema dinâmico.
- **CSS Modules com Variáveis CSS:** isolamento de estilos por componente sem conflitos de classes e centralização de tokens de cores, bordas e sombras em `:root` e `:root.dark` (modo escuro).
- **Lucide React:** ícones leves e consistentes em SVG.
- **Persistência local (`localStorage`):** mantém apenas a sessão de acesso da tela de login e a preferência de tema claro/escuro sem alterar os dados vindos da API.
- **Vitest + React Testing Library:** testes unitários das regras de negócio (`maskCard`, estatísticas, filtros, formatadores, CSV) e testes de integração de interface.
- **Oxlint:** análise estática ultrarrápida garantindo 0 erros e 0 alertas no código.
- **PWA (`vite-plugin-pwa` + Workbox):** aplicativo instalável no celular e desktop (Web App Manifest, ícones PNG 192/512 + *maskable* + iOS `apple-touch-icon`, Service Worker com cache offline, botão *Instalar app* na interface e indicador de modo offline).
- **Docker + Nginx:** build em duas etapas (*multi-stage*) usando `npm ci` para gerar uma imagem final leve contendo apenas o Nginx e os arquivos estáticos prontos.

---

## Como rodar o projeto

### Opção 1 — Localmente com Node.js

Pré-requisito: **Node.js 22+** (22.12 ou superior) instalado.

```bash
# 1. Clonar o repositório
git clone https://github.com/Sn0wdem/Gestao-Funcionario.git
cd Gestao-Funcionario

# 2. Instalar as dependências
npm ci

# 3. Iniciar em modo de desenvolvimento
npm run dev
```

Acesse no navegador o endereço exibido no terminal.

Outros scripts disponíveis:

```bash
npm test          # Executa todos os testes unitários e de UI (Vitest + Testing Library)
npm run lint      # Verifica qualidade de código (Oxlint)
npm run build     # Compila TypeScript e gera o build de produção em dist/
npm run preview   # Visualiza localmente o build de produção
```

### Opção 2 — Com Docker

Pré-requisito: **Docker** instalado.

```bash
docker build -t desafio-funcionarios .
docker run -p 8080:80 desafio-funcionarios
```

Abra no navegador: `http://localhost:8080`

---

## Metodologia e Arquitetura

### Metodologia de desenvolvimento

- **Entrega incremental orientada aos requisitos:** o sistema foi construído em ciclos verticais por funcionalidade (tela de login → consumo da API e 6 indicadores → 3 gráficos interativos → tabela com 11 colunas, pesquisa, filtros e ordenação → detalhes em modal e página dedicada → responsividade, tema escuro e PWA), mantendo a aplicação sempre funcional e testável a cada etapa.
- **Qualidade e validação contínua:** regras de negócio protegidas por testes unitários, fluxos críticos validados por testes de integração de interface (**Vitest + React Testing Library**), checagem estrita de tipos (**TypeScript**), lint zerado (**Oxlint**) e histórico com **Conventional Commits**.
- **Foco em UX, responsividade e acessibilidade:** tabela completa com 11 colunas no desktop, cards responsivos em tablet e celular, estados explícitos de carregamento/vazio/erro e suporte a navegação por teclado e leitores de tela (*ARIA* e *focus trap*).

### Arquitetura e Separação de Responsabilidades

O projeto adota uma **arquitetura modular em camadas** baseada no princípio de **Responsabilidade Única (SRP)** e **fluxo unidirecional de dados**, evitando acoplamento entre chamadas HTTP, regras de negócio e renderização visual:

```text
DummyJSON API (GET /users?limit=0 e GET /users/:id)
        ↓
  src/services/   → Comunicação HTTP isolada (api.ts)
        ↓
  src/hooks/      → Estado reativo, efeitos, sincronização na URL e ciclo de vida
        ↓
  src/utils/      → Regras de negócio em funções puras (cálculos, filtros, máscara, CSV)
        ↓
  src/pages/      → Orquestração das telas (Login/, Dashboard/, UserDetail/)
        ↓
  src/components/ → Interface reutilizável, gráficos dedicados e modal (CSS Modules)
```

| Camada / Módulo | Responsabilidade principal |
| --- | --- |
| **`src/assets/`** | Ativos estáticos importados pelo bundler (logotipo da aplicação). |
| **`src/types/`** | Contratos e interfaces TypeScript (`User`, `UserFilters`, `DashboardStats`, `SortField`), garantindo segurança de ponta a ponta. |
| **`src/services/`** | Isola o acesso externo (`api.ts` consumindo `DummyJSON`: `fetchAllUsers` e `fetchUserById`). |
| **`src/utils/`** | Domínio em **funções puras** sem dependência do React: cálculos de métricas (`dashboardStats`), pipeline de pesquisa/filtros/ordenação (`userFilters`), máscara de cartão (`maskCard`), formatação pt-BR (`formatters`) e exportação CSV (`exportCsv`). |
| **`src/hooks/`** | Custom hooks que encapsulam estado e efeitos reutilizáveis (`useUsers`, `useDashboardParams`, `useDebounce`, `useAuth`, `useTheme`, `useModalAccessibility`, `usePWAInstall`, `useOnlineStatus`). |
| **`src/pages/`** | Pastas dedicadas por tela (`Login/`, `Dashboard/` e `UserDetail/`) responsáveis por compor hooks, conectar eventos e distribuir dados aos componentes filhos. |
| **`src/components/`** | Componentes de apresentação desacoplados e estilizados com **CSS Modules**, incluindo uma pasta dedicada `charts/` com um componente isolado para cada gráfico Recharts. |

---

## Estrutura de pastas

```text
├── Dockerfile                 # Build multi-stage (Node + npm ci -> Nginx)
├── nginx.conf                 # Configuração do Nginx com fallback SPA (try_files)
├── vercel.json                # Rewrite para rotas SPA e headers PWA na Vercel
├── DICIONARIO.md              # Glossário técnico completo do projeto
├── docs/                      # GIF de demonstração, capturas de tela e ícones SVG da documentação
├── public/                    # Ícones estáticos do PWA (192x192, 512x512, maskable, apple-touch-icon)
└── src/
    ├── assets/                # Logotipo importado estaticamente (logo.jpeg)
    ├── types/                 # Interfaces TypeScript da resposta da API e filtros
    ├── services/              # Camada HTTP isolada (api.ts para DummyJSON)
    ├── hooks/                 # Hooks reutilizáveis (useUsers, useDebounce, useAuth, useTheme, useDashboardParams, useModalAccessibility, usePWAInstall, useOnlineStatus)
    ├── utils/                 # Funções puras (maskCard, cálculos, filtros, formatadores, CSV, clipboard)
    │   └── __tests__/         # Testes unitários das regras de negócio
    ├── components/            # Componentes de UI (Header, StatsCards, Toolbar, Tabela, Modal/Conteúdo de Detalhes, Gráficos, PWA)
    │   ├── charts/            # Um componente dedicado para cada gráfico Recharts
    │   └── __tests__/         # Testes de integração de interface (React Testing Library)
    └── pages/
        ├── Login/             # Tela de acesso (/login)
        ├── Dashboard/         # Painel principal com indicadores, gráficos e tabela (/dashboard)
        └── UserDetail/        # Página dedicada de detalhes do funcionário (/users/:id)
```

---

## Decisões técnicas

- **Busca completa da API com `?limit=0`:** o endpoint padrão `GET https://dummyjson.com/users` retorna apenas 30 usuários, embora o campo `total` indique 208 registros. Para evitar métricas distorcidas no Dashboard e nos gráficos, a chamada em `src/services/api.ts` utiliza `https://dummyjson.com/users?limit=0`, preservando integralmente os 208 usuários originais da DummyJSON sem qualquer alteração local.
- **Validação fiel na tela de Login:** conforme o requisito (*"apenas validar se os campos foram preenchidos"*), o formulário em `src/pages/Login/` verifica apenas o preenchimento obrigatório de e-mail e senha antes de redirecionar para `/dashboard`, sem autenticação externa.
- **Tabela com 11 colunas separadas no desktop:** `UsersTable` exibe cada campo exigido em sua própria coluna (`Foto`, `Nome`, `Username`, `Email`, `Telefone`, `Empresa`, `Cargo`, `Cidade`, `Estado`, `Sexo` e `Idade`, além do botão de ação *Detalhes*) dentro de um contêiner com rolagem horizontal suave quando necessário, alternando automaticamente para cards agrupados em tablet e celular (`<= 1024px`).
- **Detalhes em modal e página dedicada (`/users/:id`) + campo "Banco":** clicar em um funcionário abre o modal rápido com todas as 5 seções e link para a página completa `/users/:id` (`src/pages/UserDetail/`). Como o objeto `bank` da API DummyJSON não fornece o nome da instituição bancária (apenas `cardNumber`, `cardType`, `cardExpire`, `currency` e `iban`), o campo **Banco** é exibido explicitamente como `"Não informado pela API"` ao lado do cartão mascarado (`**** **** **** 1234`), validade, bandeira/tipo, moeda e IBAN.
- **Regras de negócio fora dos componentes:** cálculos do Dashboard, máscara do cartão (`maskCard`), formatação pt-BR (`dd/mm/aaaa`, `Masculino/Feminino`, `cm`, `kg`) e pipeline de pesquisa/filtros/ordenação ficam em funções puras dentro de `src/utils/`.
- **Pipeline único de filtragem e paginação:** pesquisa (com `useDebounce`), filtros simultâneos e ordenação rodam em sequência sobre a mesma lista; a paginação (10 ou 20 por página) é aplicada somente ao final para nunca esconder resultados.
- **Estado sincronizado na URL (`useDashboardParams`):** pesquisa, filtros, ordenação, página e escopo das métricas (`Global` vs. `Filtrado`) são refletidos na URL, permitindo recarregar a página sem perder o recorte e compartilhar buscas pelo botão **Copiar link**.
- **Três estados de requisição:** `useUsers` e `UserDetailPage` tratam explicitamente carregamento (skeleton), erro (`"Não foi possível carregar os dados. Tente novamente mais tarde."` + botão *"Tentar novamente"*) e sucesso, utilizando `AbortController` para evitar *race conditions*.
- **SPA com `vercel.json` e `nginx.conf`:** o React Router controla rotas no cliente (`/dashboard` e `/users/:id`), então o servidor redireciona caminhos desconhecidos para `/index.html` (rewrites na Vercel e `try_files $uri $uri/ /index.html;` no Nginx), além de aplicar headers de revalidação para o Service Worker e Manifesto do PWA.
- **Code-splitting no build:** `DashboardPage` e `UserDetailPage` são carregadas com `React.lazy` e o `recharts` é separado em chunk próprio no `vite.config.ts`, mantendo a tela inicial de login leve.

---

## Requisitos atendidos

### Obrigatórios

<img src="./docs/icons/check-blue.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Login com e-mail, senha e botão **Entrar**, validando apenas se os campos foram preenchidos, com redirecionamento direto para `/dashboard`<br/>
<img src="./docs/icons/check-blue.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Dashboard com os 6 indicadores calculados fielmente sobre os dados reais da API (`GET /users?limit=0`): total de usuários, homens, mulheres, média de idade, usuário mais velho e usuário mais novo<br/>
<img src="./docs/icons/check-blue.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Listagem em tabela no desktop com todas as 11 colunas separadas: foto, nome, username, e-mail, telefone, empresa, cargo, cidade, estado, sexo e idade<br/>
<img src="./docs/icons/check-blue.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Pesquisa sem recarregar a página por nome, sobrenome, e-mail e empresa (com atalho `/` e botão limpar)<br/>
<img src="./docs/icons/check-blue.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Filtros simultâneos por sexo, faixa de idade, empresa e estado (com chips removíveis individuais)<br/>
<img src="./docs/icons/check-blue.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Ordenação por nome, idade, empresa e cidade (crescente e decrescente, pelo seletor e pelo cabeçalho da tabela)<br/>
<img src="./docs/icons/check-blue.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Detalhes em modal e página dedicada (`/users/:id`) com as 5 seções: dados pessoais completos, contato (com cópia rápida), endereço, empresa e dados bancários (incluindo campo **Banco**)<br/>
<img src="./docs/icons/check-blue.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Número do cartão mascarado exibindo somente os últimos 4 dígitos (`**** **** **** 1234`)<br/>
<img src="./docs/icons/check-blue.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Gráficos interativos com Recharts: usuários por sexo (pizza), usuários por empresa (barras) e média de idade por sexo (barras)<br/>
<img src="./docs/icons/check-blue.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Layout responsivo para desktop, tablet e celular + mensagem amigável idêntica ao requisito em caso de falha da API

### Diferenciais e extras implementados

<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; React + TypeScript com Vite e arquitetura modular (`pages/Login/`, `pages/Dashboard/`, `pages/UserDetail/`, `src/assets/`)<br/>
<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Chamada com `?limit=0` para trazer todos os 208 usuários reais sem distorcer indicadores<br/>
<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Loading com skeleton, estado vazio (*"Nenhum usuário encontrado"*) com botão *Limpar filtros* e botão *Tentar novamente* no erro<br/>
<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Debounce na pesquisa e paginação da tabela (10 ou 20 por página) com rolagem suave para o topo da lista<br/>
<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Dados traduzidos e formatados para pt-BR (`Masculino/Feminino`, `dd/mm/aaaa`, `cm`, `kg`)<br/>
<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Rotas protegidas com persistência de sessão em `localStorage` e botão **Sair**<br/>
<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Filtros, busca e ordenação salvos na URL + botão **Copiar link** e alternância Global vs. Recorte filtrado<br/>
<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Modo escuro All Black completo com persistência de preferência e gráficos adaptados ao tema<br/>
<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Exportação da lista filtrada para CSV compatível com Excel (UTF-8 BOM, sem dados bancários sensíveis)<br/>
<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Containerização com Docker multi-stage (`npm ci`) + `nginx.conf` e deploy configurado na Vercel (`vercel.json`)<br/>
<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; PWA instalável (Web App Manifest, Service Worker com cache offline, ícones PNG/maskable/iOS, botão *Instalar app* e indicador offline)<br/>
<img src="./docs/icons/check-green.svg" width="16" height="16" align="absmiddle" alt="Concluído" />&nbsp; Testes unitários e de integração com Vitest + React Testing Library (`npm test`)

---

## O que eu faria com mais tempo

- **Paginação, pesquisa e filtros server-side** caso a base crescesse para dezenas de milhares ou milhões de registros.
- **TanStack Query (React Query)** para cache avançado, revalidação automática em segundo plano e deduplicação de requisições.
- **Testes E2E com Playwright** cobrindo navegação real em viewports de desktop, tablet e celular.
- **Pipeline de CI/CD no GitHub Actions** rodando `npm ci`, `npm run lint`, `npm test` e `npm run build` automaticamente a cada pull request.
