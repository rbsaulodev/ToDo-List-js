console.log('Script carregado com sucesso!');

// Variaveis globais
let tasks = [];
let nextId = 1;
let editId = null;

// Metodos auxiliares
function clearForm() {
    document.getElementById('taskTitle').value = '';
    document.getElementById('taskStatus').value = 'TODO';
    document.getElementById('btnSave').innerText = 'Adicionar Tarefa';
    document.getElementById('btnCancel').style.display = 'none';
    editId = null;
}

function handleSave() {
    const title = document.getElementById('taskTitle').value;
    const status = document.getElementById('taskStatus').value;

    if (!title) return alert("Digite um título!");

    if (editId === null) {
        createTask(title, status);
    } else {
        updateTask(editId, title, status);
    }

    clearForm();
    renderTasks();
}

function fillFormForEdit(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        document.getElementById('taskTitle').value = task.title;
        document.getElementById('taskStatus').value = task.status;
        document.getElementById('btnSave').innerText = 'Atualizar';
        document.getElementById('btnCancel').style.display = 'inline-block';
        editId = id;
    }
}

// CRUD
function createTask(title, status) {
    const newTask = {
        id: nextId++, 
        title,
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
                <td>${task.title}</td>
                <td><strong>${task.status}</strong></td>
                <td>
                    <button class="btn-edit" onclick="fillFormForEdit(${task.id})">Editar</button>
                    <button class="btn-delete" onclick="deleteTask(${task.id})">Excluir</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}   

function updateTask(id, title, status) {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, title, status } : task
    );
}

function deleteTask(id) {
    if (confirm("Deseja realmente excluir esta tarefa?")) {
        tasks = tasks.filter(task => task.id !== id);
        renderTasks();
    }
}

// Inicialização
renderTasks();