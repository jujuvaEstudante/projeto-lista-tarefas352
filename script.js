document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addButton = document.getElementById('addButton');
    const taskList = document.getElementById('taskList');

    // Função para adicionar tarefa
    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === "") {
            alert("Por favor, digite uma tarefa!");
            return;
        }

        // Criar o elemento li
        const li = document.createElement('li');
        
        // Criar o span para o texto da tarefa
        const span = document.createElement('span');
        span.textContent = taskText;
        li.appendChild(span);

        // Criar o botão de excluir
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Excluir';
        removeBtn.className = 'remove-btn';
        
        // Adicionar funcionalidade de remover ao clicar no botão
        removeBtn.onclick = function() {
            taskList.removeChild(li);
        };

        // Adicionar funcionalidade de remover ao clicar na própria li (opcional conforme instrução)
        // span.onclick = function() {
        //     taskList.removeChild(li);
        // };

        li.appendChild(removeBtn);
        taskList.appendChild(li);

        // Limpar o input
        taskInput.value = "";
        taskInput.focus();
    }

    // Evento de clique no botão adicionar
    addButton.addEventListener('click', addTask);

    // Evento de pressionar Enter no input
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});
