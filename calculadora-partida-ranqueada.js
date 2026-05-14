const readLine = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');


function calculadoraSaldoVitorias(vitorias, derrotas) {
    return vitorias - derrotas;
}

function calcularRanking(saldoVitorias) {

    let ranking = "";

    if (saldoVitorias <= 10) {
        ranking = "Ferro";
    }
    else if (saldoVitorias <= 20) {
        ranking = "Bronze";
    }
    else if (saldoVitorias <= 50) {
        ranking = "Prata";
    }
    else if (saldoVitorias <= 80) {
        ranking = "Ouro";
    }
    else if (saldoVitorias <= 90) {
        ranking = "Diamante";
    }
    else if (saldoVitorias <= 100) {
        ranking = "Lendário";
    }
    else if (saldoVitorias > 100) {
        ranking = "Imortal";
    }

    return ranking;
}


async function main() {

    const rl = readLine.createInterface({ input, output });
    let loop = "";

    do{
        let vitorias = Number(await rl.question('Digite o número de vitórias: '));
        let derrotas = Number(await rl.question('Digite o número de derrotas: '));

        let saldoVitorias = calculadoraSaldoVitorias(vitorias, derrotas);
        let ranking = calcularRanking(saldoVitorias);


        console.log("O Herói tem de saldo de " + saldoVitorias + " está no nível de " + ranking + "!");

        loop = await rl.question('Deseja inserir dados de um novo jogador? [S/N]: ');
    }while (loop.toLowerCase() == "s");
    rl.close();
}

main();