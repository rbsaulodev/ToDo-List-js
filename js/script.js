console.log('Script carregado com sucesso!');

// Variaveis globais
let tasks = [];
let nextId = 1;
let editId = null;

// Metodos auxiliares
function clearForm() {
    document.getElementById('taskTitle').value = '';
    document.getElementById('taskDescription').value = '';
    document.getElementById('taskStatus').value = 'TODO';
    document.getElementById('btnSave').innerText = 'Adicionar Tarefa';
    document.getElementById('btnCancel').style.display = 'none';
    editId = null;
}

function handleSave() {
    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const status = document.getElementById('taskStatus').value;

    if (!title || !description) return alert("Preencha título e descrição!");

    if (editId === null) {
        createTask(title, description, status);
    } else {
        updateTask(editId, title, description, status);
    }

    clearForm();
    renderTasks();
}

function fillFormForEdit(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        document.getElementById('taskTitle').value = task.title;
        document.getElementById('taskDescription').value = task.description;
        document.getElementById('taskStatus').value = task.status;
        document.getElementById('btnSave').innerText = 'Atualizar';
        document.getElementById('btnCancel').style.display = 'inline-block';
        editId = id;
        window.scrollTo(0, 0);
    }
}

// CRUD
function createTask(title, description, status) {
    const newTask = {
        id: nextId++, 
        title,
        description,
        status
    };
    tasks.push(newTask);
}

function renderTasks(filter = 'ALL') {
    const tableBody = document.getElementById('taskTableBody');
    if (!tableBody) return; 
    
    tableBody.innerHTML = '';

    const filteredTasks = filter === 'ALL' 
        ? tasks 
        : tasks.filter(t => t.status === filter);

    filteredTasks.forEach(task => {
        const row = `
            <tr>
                <td><strong>${task.title}</strong></td>
                <td>${task.description}</td>
                <td><small>${task.status}</small></td>
                <td>
                    <button class="btn-edit" onclick="fillFormForEdit(${task.id})">Editar</button>
                    <button class="btn-delete" onclick="deleteTask(${task.id})">Excluir</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}   

function updateTask(id, title, description, status) {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, title, description, status } : task
    );
}

function deleteTask(id) {
    if (confirm("Deseja realmente excluir esta tarefa?")) {
        tasks = tasks.filter(task => task.id !== id);
        renderTasks();
    }
}

renderTasks();