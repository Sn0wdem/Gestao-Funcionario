import { describe, expect, it } from 'vitest';
import {
  formatBirthDate,
  formatGender,
  formatHeight,
  formatWeight,
} from '../formatters';

describe('formatters', () => {
  it('traduz male e female para Masculino e Feminino', () => {
    expect(formatGender('male')).toBe('Masculino');
    expect(formatGender('female')).toBe('Feminino');
  });

  it('formata data YYYY-M-D para dd/mm/aaaa sem deslocamento de fuso', () => {
    expect(formatBirthDate('1996-5-30')).toBe('30/05/1996');
    expect(formatBirthDate('2000-1-9')).toBe('09/01/2000');
  });

  it('formata altura e peso com unidades brasileiras', () => {
    expect(formatHeight(193.24)).toBe('193,2 cm');
    expect(formatWeight(63.16)).toBe('63,2 kg');
  });
});
