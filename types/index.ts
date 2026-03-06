// ─── Enums ───────────────────────────────────────────────────────────────────

/**
 * Tipo da transação.
 * 1 = Receita | 2 = Despesa
 */
export enum TransactionType {
  Income = 1,
  Expense = 2,
}

/**
 * Finalidade da categoria.
 * 1 = Despesa | 2 = Receita | 3 = Ambas
 */
export enum TransactionCategoryType {
  Expense = 1,
  Income = 2,
  Both = 3,
}

// ─── Entidades principais ─────────────────────────────────────────────────────

export type UserDto = {
  id: string;
  name: string;
  age: number;
};

export type CategoryDto = {
  id: string;
  description: string;
  finality: TransactionCategoryType;
};

export type TransactionDto = {
  id: string;
  description: string;
  value: number;
  type: TransactionType;
  categoryId: string;
  categoryDescription: string;
  userId: string;
  userName: string;
};

// ─── Comandos (requisições) ───────────────────────────────────────────────────

export type CreateUserCommand = {
  name: string;
  age: number;
};

export type UpdateUserBody = {
  name: string;
  age: number;
};

export type CreateCategoryCommand = {
  description: string;
  finality: TransactionCategoryType;
};

export type CreateTransactionCommand = {
  description: string;
  value: number;
  type: TransactionType;
  categoryId: string;
  userId: string;
};

// ─── Resultados ───────────────────────────────────────────────────────────────

export type CreateUserResult = {
  user: UserDto;
};

export type DeleteUserResult = {
  userId: string;
};

// ─── Relatórios ──────────────────────────────────────────────────────────────

export type PersonTotalsDto = {
  personId: string;
  personName: string;
  totalIncome: number;
  totalExpense: number;
  balance: number;
};

export type GetTotalsByPersonResult = {
  persons: PersonTotalsDto[];
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
};

export type CategoryTotalsDto = {
  categoryId: string;
  description: string;
  finality: TransactionCategoryType;
  totalIncome: number;
  totalExpense: number;
  balance: number;
};

export type GetTotalsByCategoryResult = {
  categories: CategoryTotalsDto[];
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
};

// ─── Paginação ────────────────────────────────────────────────────────────────

/**
 * Envelope paginado retornado pela API para endpoints de listagem.
 * `items` contém os registros da página atual.
 * `totalCount` é o total de registros sem filtro de página.
 */
export type PaginatedResult<T> = {
  items: T[];
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
};

export type PaginatedParams = {
  pageNumber?: number;
  pageSize?: number;
};

export type UsersParams = PaginatedParams & {
  searchTerm?: string;
};

export type TransactionsParams = PaginatedParams & {
  userId?: string;
  categoryId?: string;
};

export type CategoriesParams = PaginatedParams & {
  finality?: TransactionCategoryType;
};
