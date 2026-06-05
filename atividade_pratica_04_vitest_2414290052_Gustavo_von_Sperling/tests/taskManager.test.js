import { describe, it, expect } from 'vitest';
import { validateTitle } from '../src/taskManager.js';

describe('validateTitle', () => {
  it('deve retornar true para titulo valido', () => {
    expect(validateTitle('Estudar TDD')).toBe(true);
  });

  it('deve retornar false para string vazia', () => {
    expect(validateTitle('')).toBe(false);
  });

  it('deve retornar false para titulo com menos de 3 caracteres', () => {
    expect(validateTitle('ab')).toBe(false);
  });

  it('deve retornar false para valor null', () => {
    expect(validateTitle(null)).toBe(false);
  });

  it('deve retornar false para valor que nao e string', () => {
    expect(validateTitle(123)).toBe(false);
  });
});