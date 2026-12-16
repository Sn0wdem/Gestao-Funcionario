import type { User, UsersApiResponse } from '../types/user';

const API_BASE_URL = 'https://dummyjson.com';

/**
 * Busca todos os usuários originais da API DummyJSON (`?limit=0`).
 * Usamos `?limit=0` porque `/users` retorna apenas 30 registros por padrão,
 * enquanto o campo `total` indica 208 usuários — evitando métricas incompletas.
 */
export async function fetchAllUsers(signal?: AbortSignal): Promise<User[]> {
  const response = await fetch(`${API_BASE_URL}/users?limit=0`, { signal });

  if (!response.ok) {
    throw new Error(`Erro HTTP ao buscar usuários: ${response.status}`);
  }

  const data: UsersApiResponse = await response.json();
  return data.users;
}

/**
 * Busca os dados detalhados de um único usuário pelo ID na API DummyJSON.
 */
export async function fetchUserById(
  id: number,
  signal?: AbortSignal,
): Promise<User> {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, { signal });

  if (!response.ok) {
    throw new Error(`Erro HTTP ao buscar usuário #${id}: ${response.status}`);
  }

  return (await response.json()) as User;
}
