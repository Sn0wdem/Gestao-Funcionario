# Dicionário Técnico do Projeto (`DICIONARIO.md`)

Guia direto em linguagem simples explicando **cada conceito, tecnologia, hook e decisão técnica** usada no projeto **Gestão de Funcionários**.

---

## 1. React & TypeScript

| Termo | O que significa | Onde aparece neste projeto |
| --- | --- | --- |
| **Componente Funcional** | Uma função JavaScript/TypeScript que recebe `props` e retorna a interface (JSX). | Todos os arquivos em `src/components/` e `src/pages/`. |
| **JSX / TSX** | Sintaxe que permite escrever marcação parecida com HTML dentro de arquivos TypeScript (`.tsx`). | `DashboardPage.tsx`, `UsersTable.tsx`, `UserDetailPage.tsx`, etc. |
| **Props** | Dados e funções enviados de um componente pai para um filho (somente leitura no filho). | Ex.: `DashboardPage` passa `users`, `onSelectUser` e `onPageChange` para `UsersTable`. |
| **Estado (`useState`)** | Dados internos que um componente guarda e que, quando alterados, fazem o React redesenhar a tela. | Ex.: `searchInput`, `selectedUser` em `src/pages/Dashboard/DashboardPage.tsx`. |
| **`useEffect`** | Hook que roda efeitos colaterais após a renderização (chamadas de API, timers, eventos de teclado/rolagem). | Busca de usuários em `useUsers.ts` e `UserDetailPage.tsx`, atalho `/` em `UsersToolbar.tsx`, scroll em `DashboardPage.tsx`. |
| **`useMemo`** | Memoriza o resultado de um cálculo caro e só recalcula quando as dependências mudam. | Filtragem/ordenação (`filterAndSortUsers`) e estatísticas (`calculateDashboardStats`) em `DashboardPage.tsx`. |
| **`useCallback`** | Memoriza a referência de uma função para evitar recriações desnecessárias entre renderizações. | `login` e `logout` em `AuthProvider.tsx` e `updateParams` em `useDashboardParams.ts`. |
| **`useRef`** | Guarda um valor mutável ou uma referência direta a um elemento DOM sem causar nova renderização. | `searchInputRef` (atalho `/`), `listSectionRef` (scroll da paginação) e `modalRef` (focus trap). |
| **Context API (`createContext` / `useContext`)** | Compartilha dados globais pela árvore de componentes sem precisar passar props manualmente em cada nível (*prop drilling*). | `AuthProvider` (`useAuth`) e `ThemeProvider` (`useTheme`). |
| **Custom Hook** | Função cujo nome começa com `use` para encapsular e reutilizar lógica de estado/efeitos fora do JSX. | `useUsers`, `useDebounce`, `useDashboardParams`, `useModalAccessibility`, `useAuth`, `useTheme`, `usePWAInstall`, `useOnlineStatus`. |
| **`React.lazy` + `Suspense`** | Carregamento sob demanda (*lazy loading*): baixa o código do Dashboard e da página de Detalhes apenas quando o usuário acessa essas rotas. | `src/App.tsx`. |
| **TypeScript (`interface` / `type`)** | Superset do JavaScript que adiciona tipagem estática e avisa erros em tempo de compilação antes de rodar no navegador. | `src/types/user.ts` define `User`, `UserFilters`, `DashboardStats`, `SortField`. |

---

## 2. Interface, UX e Acessibilidade

| Termo | O que significa | Onde aparece neste projeto |
| --- | --- | --- |
| **SPA (Single Page Application)** | Aplicação que carrega uma única página HTML (`index.html`) e troca as telas no navegador via JavaScript sem recarregar a página inteira. | `BrowserRouter` em `src/App.tsx` (`/login`, `/dashboard`, `/users/:id`). |
| **CSS Modules (`.module.css`)** | Escopo local de CSS: cada classe gera um nome único no build, evitando conflitos de estilo entre componentes. | `Header.module.css`, `UsersTable.module.css`, `UserDetailPage.module.css`, etc. |
| **Variáveis CSS (`:root` e `:root.dark`)** | Tokens centralizados de cores, fontes, raios e sombras; trocar para modo escuro basta aplicar a classe `.dark` no `<html>`. | `src/index.css` + `ThemeProvider.tsx`. |
| **Skeleton Loading** | Blocos animados no formato da interface final exibidos enquanto os dados carregam, evitando "pulos" de layout (*layout shift*). | `src/components/DashboardSkeleton.tsx` e `UserDetailPage.tsx`. |
| **Estado Vazio (Empty State)** | Mensagem clara quando busca/filtros retornam zero resultados, diferenciando "nenhum resultado" de erro técnico. | `"Nenhum usuário encontrado"` + botão *Limpar filtros* em `UsersTable.tsx`. |
| **Debounce** | Atraso controlado antes de aplicar uma ação contínua: só filtra após o usuário pausar a digitação (~280 ms). | `src/hooks/useDebounce.ts`. |
| **Cross-filtering** | Clicar em um elemento de um gráfico (ex.: barra de uma empresa ou fatia de sexo) aplica automaticamente aquele filtro na tabela. | `GenderPieChart`, `AverageAgeByGenderChart` e `CompanyBarChart`. |
| **Chips de Filtros Ativos** | Etiquetas clicáveis que mostram exatamente quais filtros estão aplicados e permitem remover um a um. | `UsersToolbar.tsx`. |
| **Query Params (Estado na URL)** | Parâmetros depois do `?` na URL (ex.: `?gender=female&state=Texas&page=2`). Mantêm a busca ao recarregar e permitem compartilhar o link. | `src/hooks/useDashboardParams.ts`. |
| **Bottom Sheet (Mobile)** | Modal que sobe da parte inferior da tela no celular, facilitando o uso com uma mão. | `UserDetailsModal.module.css`. |
| **Focus Trap & Restauração de Foco** | Mantém a navegação por teclado (`Tab`) presa dentro do modal aberto, fecha com `Escape` e devolve o foco ao botão de origem ao fechar. | `src/hooks/useModalAccessibility.ts`. |
| **Toast** | Notificação breve e não intrusiva no canto da tela confirmando ações como link copiado. | `src/pages/Dashboard/DashboardPage.tsx`. |
| **ARIA (`aria-label`, `role`, `aria-live`)** | Atributos HTML que tornam botões, diálogos e avisos dinâmicos compreensíveis para leitores de tela. | Modal (`role="dialog"`), alertas (`role="alert"`), toasts (`role="status"`). |

---

## 3. API, Dados e Regras de Negócio

| Termo | O que significa | Onde aparece neste projeto |
| --- | --- | --- |
| **API REST / JSON** | Interface HTTP de onde consumimos os dados originais de funcionários em formato JSON (`GET https://dummyjson.com/users?limit=0` e `GET /users/:id`). | `src/services/api.ts`. |
| **Parâmetro `?limit=0`** | A DummyJSON devolve apenas 30 usuários por padrão. Passando `limit=0`, trazemos todos os 208 usuários para não distorcer as estatísticas. | `src/services/api.ts`. |
| **`AbortController`** | Mecanismo nativo do navegador para cancelar requisições HTTP em andamento caso o componente seja desmontado ou recarregado, evitando *race conditions*. | `src/hooks/useUsers.ts` e `src/pages/UserDetail/UserDetailPage.tsx`. |
| **Funções Puras (`src/utils/`)** | Funções que recebem entradas e devolvem saídas sem alterar variáveis externas nem depender do React — muito mais fáceis de testar e reutilizar. | `dashboardStats.ts`, `userFilters.ts`, `maskCard.ts`, `formatters.ts`. |
| **Máscara de Cartão (`maskCard`)** | Oculta os dígitos sensíveis de um número de cartão exibindo apenas os últimos 4 dígitos (`**** **** **** 1234`). | `src/utils/maskCard.ts`. |
| **CSV com UTF-8 BOM** | Formato de planilha separado por ponto e vírgula com marcador `\uFEFF` no início para o Excel reconhecer acentos em português corretamente, omitindo dados bancários sensíveis. | `src/utils/exportCsv.ts`. |

---

## 4. Acesso, Rotas e Persistência Local

| Termo | O que significa | Onde aparece neste projeto |
| --- | --- | --- |
| **Validação de Formulário (Client-side)** | Verifica apenas se os campos de e-mail e senha foram preenchidos antes de liberar o acesso ao Dashboard, sem necessidade de backend ou autenticação real. | `src/pages/Login/LoginPage.tsx`. |
| **Rotas Protegidas** | Componente intermediário que verifica se há sessão ativa; caso contrário, redireciona para `/login` preservando a rota de origem. | `src/components/ProtectedRoute.tsx`. |
| **`localStorage`** | Armazenamento local do navegador que persiste a sessão de acesso e a preferência de tema claro/escuro entre recarregamentos da página. | `AuthProvider.tsx`, `ThemeProvider.tsx`. |

---

## 5. Build, Testes, Qualidade e Infraestrutura

| Termo | O que significa | Onde aparece neste projeto |
| --- | --- | --- |
| **Vite** | Ferramenta moderna de desenvolvimento e empacotamento (*bundler*) muito mais rápida que ferramentas legadas. | `vite.config.ts`. |
| **Code Splitting** | Divide o JavaScript final em pedaços menores (ex.: `recharts` e `react-vendor` separados), acelerando o carregamento inicial. | `vite.config.ts`. |
| **Vitest** | Framework de testes rápidos compatível com Vite para validar funções puras e fluxos de UI. | `vitest.config.ts`, `npm test`. |
| **React Testing Library + jsdom** | Simula o DOM no Node.js e testa os componentes como um usuário real (clicando em botões, preenchendo formulários e checando o que aparece na tela). | `src/components/__tests__/AppFlows.test.tsx`. |
| **Oxlint** | Linter escrito em Rust que verifica boas práticas de React/TypeScript em milissegundos. | `.oxlintrc.json`, `npm run lint`. |
| **Dockerfile Multi-stage** | Build Docker em duas etapas: a 1ª usa Node.js (`npm ci && npm run build`); a 2ª copia só o `dist/` para uma imagem Nginx mínima, sem levar Node nem `node_modules`. | `Dockerfile`. |
| **Nginx `try_files`** | Regra `try_files $uri $uri/ /index.html;` que impede erro `404` ao recarregar `/dashboard` ou `/users/:id` direto no navegador, delegando a rota ao React Router. | `nginx.conf` (e equivalente em `vercel.json`). |
| **PWA (Progressive Web App)** | Aplicação web instalável na tela inicial (celular e desktop) com comportamento de app nativo (`display: standalone`), Web App Manifest e ícones dedicados. | `vite.config.ts`, `PWAInstallButton.tsx`, `usePWAInstall.ts`. |
| **Service Worker & Cache Offline** | Script executado em segundo plano pelo navegador (gerado via Workbox) que faz cache dos arquivos estáticos e permite continuar usando o app sem internet. | `vite.config.ts`, `OfflineIndicator.tsx`, `useOnlineStatus.ts`. |
| **Conventional Commits** | Padrão de mensagens de commit com prefixos semânticos (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`) para manter o histórico legível. | Histórico Git do repositório. |
