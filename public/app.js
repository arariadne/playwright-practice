const $ = (id) => document.getElementById(id);
const loadTasks = () => JSON.parse(localStorage.getItem('tasks') || '[]');
const saveTasks = (tasks) => localStorage.setItem('tasks', JSON.stringify(tasks));
let tasks = loadTasks();

function showMessage(text) {
  $('message').textContent = text;
  $('message').hidden = !text;
}

function render() {
  const signedIn = localStorage.getItem('signedIn') === 'yes';
  $('login').hidden = signedIn;
  $('tasks').hidden = !signedIn;
  $('list').replaceChildren(...tasks.map((title) => {
    const item = document.createElement('li');
    item.textContent = title;
    return item;
  }));
}

$('login').addEventListener('submit', async (event) => {
  event.preventDefault();
  const email = $('email').value.trim();
  const password = $('password').value;
  if (!email || !password) return showMessage('Enter your email and password.');
  try {
    const res = await fetch('/api/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    if (res.status === 401) return showMessage('Wrong email or password.');
    if (!res.ok) throw new Error('server error');
    localStorage.setItem('signedIn', 'yes');
    showMessage('');
    render();
  } catch {
    showMessage('Something went wrong. Please try again.');
  }
});

$('add').addEventListener('submit', (event) => {
  event.preventDefault();
  const title = $('task').value.trim();
  if (!title) return showMessage('Enter a task name.');
  tasks.push(title);
  // saveTasks(tasks);
  $('task').value = '';
  showMessage('');
  render();
});

$('logout').addEventListener('click', () => {
  localStorage.removeItem('signedIn');
  $('password').value = '';
  showMessage('');
  render();
});

render();
