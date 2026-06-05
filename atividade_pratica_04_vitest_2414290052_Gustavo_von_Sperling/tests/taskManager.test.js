import { describe, it, expect, beforeEach } from 'vitest';
import {
  validateTitle,
  createTask,
  resetId,
  addTask,
  toggleTask,
  removeTask,
  filterTasks,
  countTasks,
  countCompleted,
  countPending,
  validatePriority,
  filterByPriority,
  isDuplicate,
  sortTasks,
  searchTasks,
} from '../src/taskManager.js';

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

describe('addTask', () => {
  beforeEach(() => {
    resetId();
  });

  it('deve adicionar uma tarefa a uma lista vazia', () => {
    const tasks = addTask([], 'Primeira tarefa');

    expect(tasks).toHaveLength(1);
    expect(tasks[0].title).toBe('Primeira tarefa');
  });

  it('deve adicionar uma tarefa a uma lista existente', () => {
    let tasks = addTask([], 'Tarefa 1');
    tasks = addTask(tasks, 'Tarefa 2');

    expect(tasks).toHaveLength(2);
    expect(tasks[1].title).toBe('Tarefa 2');
  });

  it('deve retornar um novo array sem modificar o original', () => {
    const original = [];
    const updated = addTask(original, 'Nova tarefa');

    expect(updated).not.toBe(original);
    expect(original).toHaveLength(0);
  });

  it('deve lancar erro para titulo invalido', () => {
    expect(() => addTask([], '')).toThrow('Titulo invalido');
    expect(() => addTask([], null)).toThrow('Titulo invalido');
    expect(() => addTask([], 'ab')).toThrow('Titulo invalido');
  });
});

describe('toggleTask', () => {
  beforeEach(() => {
    resetId();
  });

  it('deve marcar uma tarefa pendente como concluida', () => {
    const task = createTask('Tarefa pendente');
    const toggled = toggleTask(task);

    expect(toggled.completed).toBe(true);
  });

  it('deve desmarcar uma tarefa concluida', () => {
    const task = createTask('Tarefa pendente');
    const completed = toggleTask(task);
    const pending = toggleTask(completed);

    expect(pending.completed).toBe(false);
  });

  it('deve manter id e titulo inalterados', () => {
    const task = createTask('Minha tarefa');
    const toggled = toggleTask(task);

    expect(toggled.id).toBe(task.id);
    expect(toggled.title).toBe(task.title);
  });

  it('deve retornar um novo objeto sem modificar o original', () => {
    const task = createTask('Tarefa original');
    const toggled = toggleTask(task);

    expect(toggled).not.toBe(task);
    expect(task.completed).toBe(false);
  });
});

describe('removeTask', () => {
  let tasks;

  beforeEach(() => {
    resetId();
    tasks = addTask([], 'Tarefa 1');
    tasks = addTask(tasks, 'Tarefa 2');
    tasks = addTask(tasks, 'Tarefa 3');
  });

  it('deve remover uma tarefa pelo id', () => {
    const updated = removeTask(tasks, 2);

    expect(updated).toHaveLength(2);
    expect(updated.find((task) => task.id === 2)).toBeUndefined();
  });

  it('deve manter as outras tarefas intactas', () => {
    const updated = removeTask(tasks, 2);

    expect(updated[0].title).toBe('Tarefa 1');
    expect(updated[1].title).toBe('Tarefa 3');
  });

  it('deve retornar um novo array sem modificar o original', () => {
    const updated = removeTask(tasks, 1);

    expect(updated).not.toBe(tasks);
    expect(tasks).toHaveLength(3);
  });

  it('deve retornar a lista completa quando o id nao existir', () => {
    const updated = removeTask(tasks, 999);

    expect(updated).toHaveLength(3);
  });

  it('deve retornar array vazio ao remover de lista vazia', () => {
    const updated = removeTask([], 1);

    expect(updated).toHaveLength(0);
  });
});

describe('filterTasks', () => {
  let tasks;

  beforeEach(() => {
    resetId();
    tasks = addTask([], 'Tarefa 1');
    tasks = addTask(tasks, 'Tarefa 2');
    tasks = addTask(tasks, 'Tarefa 3');
    tasks = tasks.map((task) => (task.id === 2 ? toggleTask(task) : task));
  });

  it('deve retornar todas as tarefas com filtro all', () => {
    const result = filterTasks(tasks, 'all');

    expect(result).toHaveLength(3);
  });

  it('deve retornar apenas tarefas pendentes', () => {
    const result = filterTasks(tasks, 'pending');

    expect(result).toHaveLength(2);
    result.forEach((task) => expect(task.completed).toBe(false));
  });

  it('deve retornar apenas tarefas concluidas', () => {
    const result = filterTasks(tasks, 'completed');

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Tarefa 2');
    expect(result[0].completed).toBe(true);
  });

  it('deve retornar todas as tarefas para filtro desconhecido', () => {
    const result = filterTasks(tasks, 'invalido');

    expect(result).toHaveLength(3);
  });

  it('deve retornar array vazio para lista vazia', () => {
    expect(filterTasks([], 'all')).toHaveLength(0);
    expect(filterTasks([], 'pending')).toHaveLength(0);
    expect(filterTasks([], 'completed')).toHaveLength(0);
  });

  it('deve retornar um novo array', () => {
    const result = filterTasks(tasks, 'all');

    expect(result).not.toBe(tasks);
  });
});

describe('countTasks', () => {
  it('deve retornar 0 para lista vazia', () => {
    expect(countTasks([])).toBe(0);
  });

  it('deve retornar o total de tarefas', () => {
    resetId();
    let tasks = addTask([], 'Tarefa 1');
    tasks = addTask(tasks, 'Tarefa 2');
    tasks = addTask(tasks, 'Tarefa 3');

    expect(countTasks(tasks)).toBe(3);
  });
});

describe('countCompleted', () => {
  let tasks;

  beforeEach(() => {
    resetId();
    tasks = addTask([], 'Tarefa 1');
    tasks = addTask(tasks, 'Tarefa 2');
    tasks = addTask(tasks, 'Tarefa 3');
    tasks = tasks.map((task) => (task.id <= 2 ? toggleTask(task) : task));
  });

  it('deve retornar 0 para lista vazia', () => {
    expect(countCompleted([])).toBe(0);
  });

  it('deve contar corretamente as tarefas concluidas', () => {
    expect(countCompleted(tasks)).toBe(2);
  });

  it('deve retornar 0 quando nenhuma tarefa esta concluida', () => {
    resetId();
    let pendingTasks = addTask([], 'Tarefa A');
    pendingTasks = addTask(pendingTasks, 'Tarefa B');

    expect(countCompleted(pendingTasks)).toBe(0);
  });
});

describe('countPending', () => {
  let tasks;

  beforeEach(() => {
    resetId();
    tasks = addTask([], 'Tarefa 1');
    tasks = addTask(tasks, 'Tarefa 2');
    tasks = addTask(tasks, 'Tarefa 3');
    tasks = tasks.map((task) => (task.id === 1 ? toggleTask(task) : task));
  });

  it('deve retornar 0 para lista vazia', () => {
    expect(countPending([])).toBe(0);
  });

  it('deve contar corretamente as tarefas pendentes', () => {
    expect(countPending(tasks)).toBe(2);
  });

  it('deve retornar 0 quando todas as tarefas estao concluidas', () => {
    const completedTasks = tasks.map((task) => ({
      ...task,
      completed: true,
    }));

    expect(countPending(completedTasks)).toBe(0);
  });
});

describe('prioridade das tarefas', () => {
  beforeEach(() => {
    resetId();
  });

  it('deve criar tarefa com prioridade informada', () => {
    const task = createTask('Tarefa urgente', 'high');

    expect(task.priority).toBe('high');
  });

  it('deve criar tarefa com prioridade medium por padrao', () => {
    const task = createTask('Tarefa comum');

    expect(task.priority).toBe('medium');
  });

  it('deve validar prioridades permitidas', () => {
    expect(validatePriority('low')).toBe(true);
    expect(validatePriority('medium')).toBe(true);
    expect(validatePriority('high')).toBe(true);
  });

  it('deve rejeitar prioridade invalida', () => {
    expect(validatePriority('urgente')).toBe(false);
  });

  it('deve filtrar tarefas por prioridade', () => {
    const tasks = [
      createTask('Tarefa baixa', 'low'),
      createTask('Tarefa alta', 'high'),
      createTask('Outra alta', 'high'),
    ];

    const result = filterByPriority(tasks, 'high');

    expect(result).toHaveLength(2);
    result.forEach((task) => expect(task.priority).toBe('high'));
  });
});

describe('duplicidade de tarefas', () => {
  beforeEach(() => {
    resetId();
  });

  it('deve identificar tarefa duplicada com mesmo titulo', () => {
    const tasks = [{ title: 'Estudar' }];

    expect(isDuplicate(tasks, 'Estudar')).toBe(true);
  });

  it('deve identificar tarefa duplicada ignorando maiusculas e minusculas', () => {
    const tasks = [{ title: 'Estudar' }];

    expect(isDuplicate(tasks, 'estudar')).toBe(true);
  });

  it('deve identificar tarefa duplicada ignorando espacos extras', () => {
    const tasks = [{ title: 'Estudar' }];

    expect(isDuplicate(tasks, '  Estudar  ')).toBe(true);
  });

  it('deve retornar false quando nao houver duplicidade', () => {
    const tasks = [{ title: 'Estudar' }];

    expect(isDuplicate(tasks, 'Trabalhar')).toBe(false);
  });

  it('deve lancar erro ao adicionar tarefa duplicada', () => {
    const tasks = addTask([], 'Estudar');

    expect(() => addTask(tasks, 'estudar')).toThrow('Tarefa duplicada');
  });
});

describe('sortTasks', () => {
  it('deve ordenar tarefas pendentes antes das concluidas', () => {
    const tasks = [
      { id: 1, title: 'Concluida 1', completed: true },
      { id: 2, title: 'Pendente 1', completed: false },
      { id: 3, title: 'Concluida 2', completed: true },
      { id: 4, title: 'Pendente 2', completed: false },
    ];

    const result = sortTasks(tasks);

    expect(result.map((task) => task.title)).toEqual([
      'Pendente 1',
      'Pendente 2',
      'Concluida 1',
      'Concluida 2',
    ]);
  });

  it('deve manter a ordem quando todas estiverem pendentes', () => {
    const tasks = [
      { id: 1, title: 'Pendente 1', completed: false },
      { id: 2, title: 'Pendente 2', completed: false },
    ];

    const result = sortTasks(tasks);

    expect(result.map((task) => task.title)).toEqual([
      'Pendente 1',
      'Pendente 2',
    ]);
  });

  it('deve manter a ordem quando todas estiverem concluidas', () => {
    const tasks = [
      { id: 1, title: 'Concluida 1', completed: true },
      { id: 2, title: 'Concluida 2', completed: true },
    ];

    const result = sortTasks(tasks);

    expect(result.map((task) => task.title)).toEqual([
      'Concluida 1',
      'Concluida 2',
    ]);
  });

  it('deve retornar array vazio para lista vazia', () => {
    expect(sortTasks([])).toHaveLength(0);
  });

  it('deve retornar um novo array sem modificar o original', () => {
    const tasks = [{ id: 1, title: 'Tarefa', completed: false }];
    const result = sortTasks(tasks);

    expect(result).not.toBe(tasks);
    expect(tasks).toHaveLength(1);
  });
});

describe('searchTasks', () => {
  const tasks = [
    { id: 1, title: 'Estudar JavaScript', completed: false },
    { id: 2, title: 'Testar aplicacao', completed: false },
    { id: 3, title: 'Comprar pao', completed: true },
  ];

  it('deve encontrar tarefas cujo titulo contem o texto buscado', () => {
    const result = searchTasks(tasks, 'est');

    expect(result).toHaveLength(2);
    expect(result.map((task) => task.title)).toEqual([
      'Estudar JavaScript',
      'Testar aplicacao',
    ]);
  });

  it('deve buscar ignorando maiusculas e minusculas', () => {
    const result = searchTasks(tasks, 'EST');

    expect(result).toHaveLength(2);
  });

  it('deve retornar array vazio quando nao encontrar resultados', () => {
    const result = searchTasks(tasks, 'xyz');

    expect(result).toHaveLength(0);
  });

  it('deve retornar array vazio para lista vazia', () => {
    const result = searchTasks([], 'algo');

    expect(result).toHaveLength(0);
  });

  it('deve retornar todas as tarefas quando a busca estiver vazia', () => {
    const result = searchTasks(tasks, '');

    expect(result).toHaveLength(3);
  });
});