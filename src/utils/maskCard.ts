/**
 * Mascara um número de cartão exibindo apenas os últimos 4 dígitos.
 * Exemplo: "3693233511855044" -> "**** **** **** 5044"
 */
export function maskCard(cardNumber: string): string {
  const digitsOnly = cardNumber.replace(/\D/g, '');

  if (digitsOnly.length < 4) {
    return '**** **** **** ****';
  }

  const lastFour = digitsOnly.slice(-4);
  return `**** **** **** ${lastFour}`;
}
