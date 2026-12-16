import type { User } from '../types/user';
import { formatBirthDate, formatGender, getFullName } from './formatters';

function escapeCsvField(value: string | number, delimiter: string): string {
  const stringValue = String(value ?? '');
  const needsQuotes =
    stringValue.includes(delimiter) ||
    stringValue.includes('"') ||
    stringValue.includes('\n') ||
    stringValue.includes('\r');

  if (!needsQuotes) {
    return stringValue;
  }

  return `"${stringValue.replace(/"/g, '""')}"`;
}

/**
 * Converte a lista atual de usuários (já filtrada e ordenada) em texto CSV
 * usando ponto e vírgula (padrão Excel pt-BR) e sem incluir dados sensíveis bancários.
 */
export function buildUsersCsv(users: User[], delimiter = ';'): string {
  const headers = [
    'Nome',
    'Username',
    'E-mail',
    'Telefone',
    'Empresa',
    'Cargo',
    'Departamento',
    'Cidade',
    'Estado',
    'Sexo',
    'Idade',
    'Data de Nascimento',
  ];

  const rows = users.map((user) => [
    getFullName(user),
    user.username,
    user.email,
    user.phone,
    user.company.name,
    user.company.title,
    user.company.department,
    user.address.city,
    user.address.state,
    formatGender(user.gender),
    user.age,
    formatBirthDate(user.birthDate),
  ]);

  const lines = [headers, ...rows].map((row) =>
    row.map((cell) => escapeCsvField(cell, delimiter)).join(delimiter),
  );

  return lines.join('\r\n');
}

/**
 * Dispara o download de um arquivo .csv com BOM UTF-8 para preservar acentos no Excel.
 */
export function downloadUsersCsv(
  users: User[],
  filename = 'funcionarios-filtrados.csv',
): void {
  const csvContent = `\uFEFF${buildUsersCsv(users)}`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
