let nextId = 1;

export function resetId() {
  nextId = 1;
}

export function validateTitle(title) {
  return typeof title === 'string' && title.trim().length >= 3;
}

export function createTask(title, priority = 'medium') {
  return {
    id: nextId++,
    title: title.trim(),
    completed: false,
    priority,
  };
}

export function addTask(tasks, title) {
  if (!validateTitle(title)) {
    throw new Error('Titulo invalido');
  }

  if (isDuplicate(tasks, title)) {
    throw new Error('Tarefa duplicada');
  }

  return [...tasks, createTask(title)];
}

export function toggleTask(task) {
  return {
    ...task,
    completed: !task.completed,
  };
}

export function removeTask(tasks, taskId) {
  return tasks.filter((task) => task.id !== taskId);
}

export function filterTasks(tasks, status) {
  switch (status) {
    case 'completed':
      return tasks.filter((task) => task.completed);
    case 'pending':
      return tasks.filter((task) => !task.completed);
    case 'all':
    default:
      return [...tasks];
  }
}

export function countTasks(tasks) {
  return tasks.length;
}

export function countCompleted(tasks) {
  return tasks.filter((task) => task.completed).length;
}

export function countPending(tasks) {
  return tasks.filter((task) => !task.completed).length;
}

export function validatePriority(priority) {
  return ['low', 'medium', 'high'].includes(priority);
}

export function filterByPriority(tasks, priority) {
  return tasks.filter((task) => task.priority === priority);
}

export function isDuplicate(tasks, title) {
  const normalizedTitle = title.trim().toLowerCase();

  return tasks.some((task) => task.title.trim().toLowerCase() === normalizedTitle);
}

export function sortTasks(tasks) {
  return [
    ...tasks.filter((task) => !task.completed),
    ...tasks.filter((task) => task.completed),
  ];
}

export function searchTasks(tasks, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === '') {
    return [...tasks];
  }

  return tasks.filter((task) =>
    task.title.toLowerCase().includes(normalizedQuery)
  );
}