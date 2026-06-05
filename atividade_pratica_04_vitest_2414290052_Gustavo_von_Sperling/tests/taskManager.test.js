import { describe, it, expect, beforeEach } from 'vitest';
import { validateTitle, createTask, resetId } from '../src/taskManager.js';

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

describe('createTask', () => {
    beforeEach(() => {
        resetId();
    });
  it('deve criar uma tarefa com as propriedades corretas', () => {
    const task = createTask('Estudar TDD');

    expect(task).toHaveProperty('id');
    expect(task).toHaveProperty('title', 'Estudar TDD');
    expect(task).toHaveProperty('completed', false);
  });

  it('deve atribuir ids incrementais', () => {
    const task1 = createTask('Tarefa 1');
    const task2 = createTask('Tarefa 2');

    expect(task2.id).toBe(task1.id + 1);
  });

  it('deve iniciar com completed igual a false', () => {
    const task = createTask('Nova tarefa');

    expect(task.completed).toBe(false);
  });

  it('deve remover espacos extras do titulo', () => {
    const task = createTask('  Titulo com espacos  ');

    expect(task.title).toBe('Titulo com espacos');
  });
});