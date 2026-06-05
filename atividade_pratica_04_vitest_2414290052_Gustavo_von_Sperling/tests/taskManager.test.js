import { describe, it, expect } from 'vitest';
import { validateTitle, createTask } from '../src/taskManager.js';

describe('createTask', () => {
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