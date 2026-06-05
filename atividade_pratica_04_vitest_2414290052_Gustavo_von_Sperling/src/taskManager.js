let nextId = 1;

export function resetId() {
  nextId = 1;
}

export function validateTitle(title) {
  return typeof title === 'string' && title.trim().length >= 3;
}

export function createTask(title) {
  return {
    id: nextId++,
    title: title.trim(),
    completed: false,
  };
}