import { describe, expect, it } from 'vitest';
import { maskCard } from '../maskCard';

describe('maskCard', () => {
  it('exibe apenas os 4 ultimos digitos de um cartao de 16 digitos', () => {
    expect(maskCard('3693233511855044')).toBe('**** **** **** 5044');
  });

  it('ignora espacos ou hifens ao mascarar o numero', () => {
    expect(maskCard('4111-1111-1111-1234')).toBe('**** **** **** 1234');
    expect(maskCard('4111 1111 1111 9876')).toBe('**** **** **** 9876');
  });

  it('retorna mascara padrao quando o numero tem menos de 4 digitos', () => {
    expect(maskCard('12')).toBe('**** **** **** ****');
    expect(maskCard('')).toBe('**** **** **** ****');
  });
});
