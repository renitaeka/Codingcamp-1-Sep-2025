let todoList = [];

function validateInput() {
  const todoInput = document.getElementById('to-do').value.trim();
  const todoDateInput = document.getElementById('date').value;

  if (todoInput === '' || todoDateInput === '') {
    alert('Please fill in both the task and due date.');
  } else {
    addTodo(todoInput, todoDateInput);
    document.getElementById('to-do').value = '';
    document.getElementById('date').value = '';
  }
}

function addTodo(todo, dueDate) {
  const todoItem = {
    task: todo,
    dueDate: dueDate,
    completed: false
  };
  todoList.push(todoItem);
  renderTodoList();
}

function toggleDone(index) {
  todoList[index].completed = !todoList[index].completed;
  renderTodoList();
}

function deleteTodo(index) {
  todoList.splice(index, 1);
  renderTodoList();
}

function deleteAllToDo() {
  todoList = [];
  renderTodoList();
}

function renderTodoList() {
  const todoListContainer = document.getElementById('todo-list');
  todoListContainer.innerHTML = '';

  const filter = document.getElementById('status-filter').value;

  let filteredTodos = todoList;
  if (filter === 'done') {
    filteredTodos = todoList.filter(item => item.completed);
  } else if (filter === 'not-done') {
    filteredTodos = todoList.filter(item => !item.completed);
  }

  if (filteredTodos.length === 0) {
    todoListContainer.innerHTML = '<p>No tasks added yet</p>';
    return;
  }

  filteredTodos.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = `task-item ${item.completed ? 'done' : ''}`;

    li.innerHTML = `
      <span class="task-text">${item.task} (📅 ${item.dueDate})</span>
      <div class="task-buttons">
        <button class="done-btn" onclick="toggleDone(${todoList.indexOf(item)})">
          ${item.completed ? 'Undo' : 'Done'}
        </button>
        <button class="delete-btn" onclick="deleteTodo(${todoList.indexOf(item)})">🗑</button>
      </div>
    `;

    todoListContainer.appendChild(li);
  });
}