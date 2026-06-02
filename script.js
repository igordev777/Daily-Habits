const inputHabito = document.querySelector("#inputHabito")
const botaoAdicionar = document.querySelector("#botaoAdicionar")
const listaDeHabitos = document.querySelector("#listaDeHabitos")
const contadorHabitos = document.querySelector("#contadorHabitos")
const barraProgresso = document.querySelector("#barraProgresso")
const botaoResetarDia = document.querySelector("#botaoResetarDia")

let habitos = JSON.parse(localStorage.getItem("habitos")) || []

function salvarHabitos() {
    localStorage.setItem("habitos", JSON.stringify(habitos))
}

function atualizarProgresso() {
    const totalHabitos = habitos.length
    const totalConcluidos = habitos.filter((habito) => habito.concluido === true).length

    contadorHabitos.textContent = `${totalHabitos}/${totalConcluidos} hábitos concluídos`
    
    if (totalHabitos === 0) {
        barraProgresso.style.width = "0%"
        return
    }

    const porcentagem = (totalConcluidos / totalHabitos) * 100
    barraProgresso.style.width = `${porcentagem}%`
}

function renderizarHabitos() {
    listaDeHabitos.innerHTML = ""

    habitos.forEach((habito) => {
        const itemDaLista = document.createElement('li')
        const checkbox = document.createElement('input')
        const texto = document.createElement('span')
        const botaoRemover = document.createElement('button')

        itemDaLista.classList.add("habito")

        if (habito.concluido === true) {
            itemDaLista.classList.add("concluido")
        }

        checkbox.type = "checkbox"
        checkbox.checked = habito.concluido

        texto.textContent = habito.texto
        botaoRemover.textContent = "Remover"

        checkbox.addEventListener("change", () => {
            habito.concluido = checkbox.checked
            salvarHabitos()
            renderizarHabitos()
        })

        botaoRemover.addEventListener("click", () => {
            habitos = habitos.filter((habitoDaVez) => habitoDaVez.id !== habito.id)
            salvarHabitos()
            renderizarHabitos()
        })

        itemDaLista.append(checkbox, texto, botaoRemover)
        listaDeHabitos.append(itemDaLista)
    })

    atualizarProgresso()
}

function adicionarHabito() {
    const textoInput = inputHabito.value.trim()

    if (textoInput === "") {
        alert("Digite um hábito antes de adicionar.")
        return
    }

    const novoHabito = {
        id: Date.now(),
        texto: textoInput,
        concluido: false
    }

    habitos.push(novoHabito)

    salvarHabitos()
    renderizarHabitos()

    inputHabito.value = ""
    inputHabito.focus()
}

function resetarDia() {
    if (habitos.length === 0) {
        alert("Não há hábitos para resetar.")
        return
    }

    const habitosConcluidos = habitos.filter((habito) => habito.concluido === true).length

    if (habitosConcluidos === 0) {
        alert("Não há nenhum hábito para resetar.")
        return
    }

    habitos.forEach((habito) => {
        habito.concluido = false
    })

    salvarHabitos()
    renderizarHabitos()
}

botaoAdicionar.addEventListener("click", adicionarHabito)

inputHabito.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") {
        adicionarHabito()
    }
})

botaoResetarDia.addEventListener('click', resetarDia)

renderizarHabitos()
