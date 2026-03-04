console.log('Script carregado com sucesso!');

let tasks = [];
let editId = null;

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
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskStatus').value = task.status;
    document.getElementById('btnSave').innerText = 'Atualizar';
    document.getElementById('btnCancel').style.display = 'inline-block';
    editId = id;
}