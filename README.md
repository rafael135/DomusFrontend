# Domus — Controle de Gastos Residenciais

Sistema web para gerenciamento de finanças domésticas, permitindo o controle de pessoas, categorias e transações (receitas e despesas), além de relatórios consolidados por pessoa e por categoria.

---

## Funcionalidades

### Pessoas
- Cadastro, edição, exclusão e listagem de pessoas.
- Ao excluir uma pessoa, todas as suas transações são removidas automaticamente.
- Campos: **ID** (gerado automaticamente), **Nome** (máx. 200 caracteres), **Idade**.

### Categorias
- Criação e listagem de categorias.
- Campos: **ID** (gerado automaticamente), **Descrição** (máx. 400 caracteres), **Finalidade** (`Despesa` / `Receita` / `Ambas`).

### Transações
- Criação e listagem de transações financeiras.
- Pessoas menores de 18 anos só podem registrar **despesas**.
- A categoria selecionada é filtrada com base no tipo da transação (ex.: tipo `Despesa` só aceita categorias com finalidade `Despesa` ou `Ambas`).
- Campos: **ID** (gerado automaticamente), **Descrição** (máx. 400 caracteres), **Valor** (número positivo), **Tipo** (`Receita` / `Despesa`), **Categoria**, **Pessoa**.

### Relatório por Pessoa
- Lista todas as pessoas com seus totais de **receitas**, **despesas** e **saldo** (receita − despesa).
- Exibe totais gerais consolidados ao final da listagem.

### Relatório por Categoria
- Lista todas as categorias com seus totais de **receitas**, **despesas** e **saldo** (receita − despesa).
- Exibe totais gerais consolidados ao final da listagem.

---

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Linguagem | TypeScript 5 |
| UI | [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/) |
| Estilização | [Tailwind CSS 4](https://tailwindcss.com/) |
| Formulários | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| HTTP Client | [Axios](https://axios-http.com/) |
| Gráficos | [Recharts](https://recharts.org/) |
| Notificações | [Sonner](https://sonner.emilkowal.ski/) |
| Temas | [next-themes](https://github.com/pacocoursey/next-themes) |

---

## Repositório do Backend

A API consumida por este frontend está disponível em:
[https://github.com/rafael135/DomusApi](https://github.com/rafael135/DomusApi)

---

## Pré-requisitos

- **Node.js** 18 ou superior
- **npm** (ou outro gerenciador de pacotes compatível)
- A **API backend** rodando e acessível (por padrão em `https://localhost:7155`)

---

## Configuração

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd domus-frontend
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente criando um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_API_URL=https://localhost:7155
```

> Caso a variável não seja definida, a aplicação utilizará `https://localhost:7155` como valor padrão.

---

## Executando

### Desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

### Produção

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## Estrutura do Projeto

```
app/                    # Rotas e pages (Next.js App Router)
│   ├── page.tsx        # Página inicial
│   ├── users/          # Cadastro de pessoas
│   ├── categories/     # Cadastro de categorias
│   ├── transactions/   # Cadastro de transações
│   └── reports/
│       ├── user/       # Relatório por pessoa
│       └── category/   # Relatório por categoria
components/             # Componentes React
│   ├── ui/             # Componentes de design system (shadcn/ui)
│   ├── users/          # Componentes de pessoas
│   ├── categories/     # Componentes de categorias
│   ├── transactions/   # Componentes de transações
│   ├── reports/        # Componentes de relatórios
│   └── layout/         # Navbar e menu lateral
services/               # Camada de integração com a API REST
types/                  # Tipos e enums TypeScript
lib/                    # Utilitários e configuração do Axios
hooks/                  # Hooks globais reutilizáveis
```

---

## Integração com a API

Todos os dados são consumidos de uma API REST externa. A URL base é configurada pela variável `NEXT_PUBLIC_API_URL`. Os principais endpoints utilizados são:

| Recurso | Método | Ação |
|---|---|---|
| `/users` | GET | Listar pessoas |
| `/users` | POST | Criar pessoa |
| `/users/{id}` | PUT | Editar pessoa |
| `/users/{id}` | DELETE | Excluir pessoa (e suas transações) |
| `/categories` | GET | Listar categorias |
| `/categories` | POST | Criar categoria |
| `/transactions` | GET | Listar transações |
| `/transactions` | POST | Criar transação |
| `/reports/by-user` | GET | Relatório de totais por pessoa |
| `/reports/by-category` | GET | Relatório de totais por categoria |
