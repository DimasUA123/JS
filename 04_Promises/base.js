const usersList = document.getElementById('users');          // В цьому завданні трохи ШІ допомагав
const todosList = document.getElementById('todos');
const todosTitle = document.getElementById('todos-title');

fetch('https://jsonplaceholder.typicode.com/users').then((response) => response.json())
.then((users) => {
    for (const user of users) {
        const li = document.createElement('li');
        li.textContent = user.name;

        li.onclick = () => {
            loadTodos(user.id, user.name);
        };

        usersList.append(li);
    }
}).catch((error) => console.log(error));

function loadTodos(userId, userName) {
    todosTitle.textContent = `Tasks of user ${userName}`;
    todosList.innerHTML = '';

    fetch(`https://jsonplaceholder.typicode.com/todos?userId=${userId}`).then((response) => response.json())
    .then((todos) => {
        for (const todo of todos) {
            const li = document.createElement('li');
            if (todo.completed){
                li.textContent = `✅ ${todo.title}`
                li.className = 'done';
            }
            else
                li.textContent = `⬜ ${todo.title}`;

            todosList.append(li);
        }
    }).catch((error) => console.log(error));
}