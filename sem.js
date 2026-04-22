
  let diadasemana = 0

let arraySegunda = []
let arrayTerça = []
let arrayQuarta = []
let arrayQuinta = []
let arraySexta = []

  function mostrar(x) {
    diadasemana = x

    switch(diadasemana) {
        case 1:
            document.getElementById("dia").innerText = "Segunda-Feira"
            break;

            case 2:
                document.getElementById("dia").innerText = "Terça-Feira"
                break;

            case 3:
                document.getElementById("dia").innerText = "Quarta-Feira"
                break;
            case 4:
                document.getElementById("dia").innerText = "Quinta-Feira"
                break;
            case 5:
                document.getElementById("dia").innerText = "Sexta-Feira"
                break;


    }
     mostrarTarefas()

}
function InserirTarefa() {
    if (diadasemana === 0) {
        alert("Selecione um dia!")
        return;
    }

    const tarefa = prompt("Digite a Tarefa:")
    const horario = prompt("Digite o Horário:")

    switch(diadasemana) {
        case 1:
            arraySegunda.push({ tarefa, horario })
            break;
        case 2:
            arrayTerça.push({ tarefa, horario })
            break;
        case 3:
            arrayQuarta.push({ tarefa, horario })
            break;
        case 4:
            arrayQuinta.push({ tarefa, horario })
            break;
        case 5:
            arraySexta.push({ tarefa, horario })
            break;
    }

    
    mostrarTarefas()
}

    function mostrarTarefas() {
        const div = document.getElementById("tarefinhas")
        div.innerHTML = ""


    switch(diadasemana) {
        case 1: 
        for(x=0;x<arraySegunda.length;x++){
           document.getElementById("tarefinhas").innerHTML+= "Horario da Tarefa: "+arraySegunda[x].horario+" Tarefa: "+arraySegunda[x].tarefa;

        }
        break;
        case 2:
            document.getElementById("tarefinhas").innerHTML+= "Horario da Tarefa: "+arrayTerça[x].horario+" Tarefa: "+arrayTerça[x].tarefa; 
        ; break;
        case 3:
            document.getElementById("tarefinhas").innerHTML+= "Horario da Tarefa: "+arrayQuarta[x].horario+" Tarefa: "+arrayQuarta[x].tarefa;
            break;
        case 4:
            document.getElementById("tarefinhas").innerHTML+= "Horario da Tarefa: "+arrayQuinta[x].horario+" Tarefa: "+arrayQuinta[x].tarefa;
         break;
            case 5:
            document.getElementById("tarefinhas").innerHTML+= "Horario da Tarefa: "+arraySexta[x].horario+" Tarefa: "+arraySexta[x].tarefa;
            break;
    }

    lista.forEach(item => {
        div.innerHTML += `<p>${item.horario} - ${item.tarefa}</p>`
    })
}
