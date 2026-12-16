import type { User } from '../types/user';

export function getFullName(user: Pick<User, 'firstName' | 'lastName'>): string {
  return `${user.firstName} ${user.lastName}`.trim();
}

export function formatGender(gender: string): string {
  const normalized = gender.toLowerCase();
  if (normalized === 'male') return 'Masculino';
  if (normalized === 'female') return 'Feminino';
  return gender;
}

/**
 * Formata datas vindas da API (ex.: "1996-5-30") para o padrão brasileiro "30/05/1996",
 * sem sofrer deslocamento de fuso horário.
 */
export function formatBirthDate(birthDate: string): string {
  const parts = birthDate.split('-');
  if (parts.length !== 3) return birthDate;

  const [year, month, day] = parts;
  return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`;
}

export function formatHeight(heightCm: number): string {
  return `${heightCm.toFixed(1).replace('.', ',')} cm`;
}

export function formatWeight(weightKg: number): string {
  return `${weightKg.toFixed(1).replace('.', ',')} kg`;
}
