const distancia = 120; // 120 QUILOMETROS
const valorPedagio = 20; // 20 REAIS

var info = []
var turnoFinalizado = false;

function aoCarregar() {
    let infoSalva = localStorage.getItem("info");
    let turno_finalizado = localStorage.getItem("turnoFinalizado");
    if (infoSalva || turnoFinalizado) {
        info = JSON.parse(infoSalva);
        turnoFinalizado = JSON.parse(turno_finalizado);

        return;
    }

    localStorage.setItem("info", info);
    localStorage.setItem("turnoFinalizado", turnoFinalizado);

    if (turnoFinalizado) {
        const divNormal = document.getElementById("div_normal");
        const divInfo = document.getElementById("div_info");

        divNormal.style.display = "none";
        divInfo.style.display = "block";
    }
}

function enviarTicket() {
    const placa = document.getElementById("input_placa").value;
    const hora_A = document.getElementById("input_hora_A").valueAsDate;
    const hora_B = document.getElementById("input_hora_B").valueAsDate;

    const tempo = subtrairHora(hora_A, hora_B);

    const velocidadeMedia = distancia / tempo;

    let valorTicket = valorPedagio;
    if (velocidadeMedia <= 60) {
        valorTicket -= (valorPedagio * 0.15);
    } else if (velocidadeMedia > 60 && velocidadeMedia <= 100) {
        valorTicket -= (valorPedagio * 0.1);
    }

    let infoFinal = {
        "placa" : placa,
        "horaA" : hora_A,
        "horaB" : hora_B,
        "velocidadeMedia" : velocidadeMedia,
        "valorAPagar" : valorTicket
    }

    if (window.confirm(`Confira as informações:\nPlaca: ${placa}\nHora A: ${(hora_A.getTime() / 3600000).toFixed(2)}h\nHora B: ${(hora_B.getTime() / 3600000).toFixed(2)}h\nVelocidade Média: ${velocidadeMedia} km/h\nValor a Pagar: R$${valorTicket}`)) {
        info.push(infoFinal);
        localStorage.setItem("info", JSON.stringify(info));

        window.alert("Informações enviadas com sucesso!");
    }
}

function finalizarTurno() {
    const divNormal = document.getElementById("div_normal");
    const divInfo = document.getElementById("div_info");
    const result = document.getElementById("result");

    if (window.confirm("Deseja finalizar seu turno?")) {
        divNormal.style.display = "none";
        divInfo.style.display = "block";

        let menorVelocidade = 0;
        let maiorVelocidade = 0;
        let totalVelocidade = 0;
        let totalValores = 0;
        let inicioProcesso = "";
        let finalProcesso = "";
        
        if (info.length === 0) {
            window.alert("Nenhum veículo registrado neste turno.");
            return;
        }

        let totalVeiculos = info.length;
        for (let i = 0; i < info.length; i++) {
            const element = info[i];
            const horaA = new Date(element.horaA);
            const horaB = new Date(element.horaB);
            const valor = element.valorAPagar;
            const velocidade = element.velocidadeMedia;
            
            if (i == 0) {
                menorVelocidade = velocidade;
                maiorVelocidade = velocidade;
                inicioProcesso = `${horaA.getTime() / 3600000}`;
            }
            
            if (velocidade > maiorVelocidade) {
                maiorVelocidade = velocidade;
            }
            
            if (velocidade < menorVelocidade) {
                menorVelocidade = velocidade;
            }
    
            if (i == (info.length - 1)) {
                finalProcesso = `${horaB.getTime() / 3600000}`;
            }
            
            totalVelocidade += velocidade;
            totalValores += valor;
        }
        
        let mediaVelocidade = (totalVelocidade / totalVeiculos).toFixed(2);

        result.innerHTML = `Menor Velocidade: ${menorVelocidade} km/h<br>Maior Velocidade: ${maiorVelocidade} km/h<br>Média das Velocidades: ${mediaVelocidade} km/h<br>Total dos Valores Cobrados: R$${totalValores}<br>Hora do Início: ${inicioProcesso}h<br>Hora do Final: ${finalProcesso}h`;
    }
}

function voltar() {
    const divNormal = document.getElementById("div_normal");
    const divInfo = document.getElementById("div_info");

    divNormal.style.display = "block";
    divInfo.style.display = "none";

    localStorage.removeItem("info");
    localStorage.removeItem("turnoFinalizado");
    window.location.reload();
}


function subtrairHora(horaA, horaB) {
    const diff = horaB.getTime() - horaA.getTime();
   
    const absDiff = Math.abs(diff);

    const final = absDiff / 3600000;

    return final;
}