'use strict';

(() => {
  const storageKey = 'cse122.ex16.tasks.v1';
  const form = document.querySelector('#task-form');
  const input = document.querySelector('#task-input');
  const list = document.querySelector('#task-list');
  const error = document.querySelector('#task-error');
  const remaining = document.querySelector('#remaining-count');
  const empty = document.querySelector('#empty-message');
  const storageNote = document.querySelector('#storage-note');
  const initialTasks = [
    { id: 'sample-1', text: 'Đọc chương HTML5 cơ bản', completed: true },
    { id: 'sample-2', text: 'Làm bài tập CSS Grid', completed: false },
    { id: 'sample-3', text: 'Quay video OBS nộp bài', completed: false }
  ];
  let tasks = loadTasks();

  function loadTasks() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === null) return initialTasks.map(task => ({ ...task }));
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed) || !parsed.every(task =>
        task && typeof task.id === 'string' && typeof task.text === 'string' &&
        task.text.trim().length > 0 && typeof task.completed === 'boolean'
      )) return initialTasks.map(task => ({ ...task }));
      return parsed.map(task => ({ id: task.id, text: task.text.slice(0, 200), completed: task.completed }));
    } catch {
      storageNote.hidden = false;
      return initialTasks.map(task => ({ ...task }));
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch {
      // Dữ liệu vẫn hoạt động trong bộ nhớ nếu localStorage bị chặn hoặc đầy.
      storageNote.hidden = false;
    }
  }

  function render() {
    const fragment = document.createDocumentFragment();
    for (const task of tasks) {
      const item = document.createElement('li');
      item.className = 'task-item';
      item.classList.toggle('is-complete', task.completed);
      const label = document.createElement('label');
      label.className = 'task-label';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'task-checkbox';
      checkbox.checked = task.completed;
      const text = document.createElement('span');
      text.className = 'task-text';
      // textContent giữ nội dung nhập là văn bản, không diễn giải thành HTML.
      text.textContent = task.text;
      label.append(checkbox, text);
      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'delete-button';
      deleteButton.textContent = 'Xoá';
      deleteButton.setAttribute('aria-label', `Xoá việc: ${task.text}`);
      checkbox.addEventListener('change', () => {
        task.completed = checkbox.checked;
        item.classList.toggle('is-complete', task.completed);
        updateCount();
        saveTasks();
      });
      deleteButton.addEventListener('click', () => {
        const position = tasks.indexOf(task);
        tasks.splice(position, 1);
        saveTasks();
        render();
        const nextCheckbox = list.querySelectorAll('.task-checkbox')[Math.min(position, tasks.length - 1)];
        (nextCheckbox || input).focus();
      });
      item.append(label, deleteButton);
      fragment.append(item);
    }
    list.replaceChildren(fragment);
    updateCount();
  }

  function updateCount() {
    const count = tasks.filter(task => !task.completed).length;
    remaining.textContent = `Còn ${count} việc chưa hoàn thành`;
    empty.hidden = tasks.length > 0;
  }

  function clearError() {
    error.hidden = true;
    error.textContent = '';
    input.removeAttribute('aria-invalid');
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) {
      input.setAttribute('aria-invalid', 'true');
      error.textContent = 'Vui lòng nhập nội dung công việc.';
      error.hidden = false;
      input.focus();
      return;
    }
    if (text.length > 200) {
      input.setAttribute('aria-invalid', 'true');
      error.textContent = 'Nội dung công việc tối đa 200 ký tự.';
      error.hidden = false;
      input.focus();
      return;
    }
    tasks.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, text, completed: false });
    saveTasks();
    render();
    input.value = '';
    clearError();
    input.focus();
  });
  input.addEventListener('input', clearError);
  render();
})();
