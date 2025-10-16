
let tarefas = []

function adicionarTarefa() {

    const inputTarefa = document.getElementById("inputTarefa")
    let tarefa = inputTarefa.value.trim()
    const mensagem = document.getElementById("mensagem")

    if (tarefa == "") {
        let mensagemError = "Digite uma tarefa para adiciona-lá!"
        mensagem.textContent = mensagemError
    } else {
        let mensagemSuc = "Tarefa adicionada com sucesso!";
        mensagem.textContent = mensagemSuc;

        tarefas.push(tarefa)
        renderizarTarefas()
    }

    inputTarefa.value = ""
}

function renderizarTarefas() {
    const listaTarefas = document.getElementById("listaTarefas")
    listaTarefas.innerHTML = ""

    for (let i = 0; i < tarefas.length; i++) {
        let novaTarefa = document.createElement("li")
        novaTarefa.textContent = tarefas[i]

        let buttonRemove = document.createElement("button")
        buttonRemove.className = "remover"
        buttonRemove.textContent = "X"
        buttonRemove.onclick = () => removeTarefa(i)

        let buttonEdit = document.createElement("button")
        buttonEdit.className = "editar"
        buttonEdit.textContent = "+"
        buttonEdit.onclick = () => editarTarefa(i)

        novaTarefa.appendChild(buttonRemove)
        novaTarefa.appendChild(buttonEdit)
        listaTarefas.appendChild(novaTarefa)
    }
}

function removeTarefa(i) {
    tarefas.splice(i, 1)
    renderizarTarefas()
}

function editarTarefa(i) {
    let tarefaEditada = prompt("Edite a tarefa:")
    if (tarefaEditada.trim() !== "") {
        tarefas[i] = tarefaEditada
        renderizarTarefas()
    }
}

function limparLista() {
    tarefas.length = 0
    renderizarTarefas()
    const mensagem = document.getElementById("mensagem")
    mensagem.textContent = "Tarefas limpas com sucesso"
}
