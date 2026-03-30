const player1 = {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0,
};

const player2 = {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0,
};

function rollDice(){
    return Math.floor(Math.random() * 6) + 1;
}

async function getRandonBlock(){
    let random = Math.random()
    let result

    switch (true) {
        case random < 0.33:
            result = "RETA"
            break;
        case random < 0.66:
            result = "CURVA";
            break;
        default:
            result = "CONFRONTO";
    }

    return result;
}
async function logRollResult(characterName, block, diceResult, attribute){
    console.log(`${characterName} 🎲 rolou um dado de ${block} 
        ${diceResult} + ${attribute} = ${diceResult + attribute}`);
    
}

function handleConfronto(character1, character2, diceResult1, diceResult2) {
    let powerResult1 = diceResult1 + character1.PODER;
    let powerResult2 = diceResult2 + character2.PODER;

    console.log(`${character1.NOME} confrontou com ${character2.NOME}! 🥊`);
    console.log(`${character1.NOME} 🎲 poder: ${diceResult1} + ${character1.PODER} = ${powerResult1}`);
    console.log(`${character2.NOME} 🎲 poder: ${diceResult2} + ${character2.PODER} = ${powerResult2}`);

    // Sorteio do item (casco ou bomba)
    const itens = [
        { nome: "casco 🐢", pontos: -1 },
        { nome: "bomba 💣", pontos: -2 }
    ];
    const itemSorteado = itens[Math.floor(Math.random() * itens.length)];
    console.log(`Item sorteado: ${itemSorteado.nome}`);

    if (powerResult1 > powerResult2) {
        console.log(`${character1.NOME} venceu o confronto!`);
        character2.PONTOS += itemSorteado.pontos; // perdedor sofre penalidade
        if (character2.PONTOS < 0) character2.PONTOS = 0; // não pode ser negativo
        character1.PONTOS++; // vencedor ganha turbo
        console.log(`${character2.NOME} perdeu ${Math.abs(itemSorteado.pontos)} ponto(s).`);
        console.log(`${character1.NOME} ganhou +1 ponto de turbo! 🚀`);
    } else if (powerResult2 > powerResult1) {
        console.log(`${character2.NOME} venceu o confronto!`);
        character1.PONTOS += itemSorteado.pontos;
        if (character1.PONTOS < 0) character1.PONTOS = 0;
        character2.PONTOS++;
        console.log(`${character1.NOME} perdeu ${Math.abs(itemSorteado.pontos)} ponto(s).`);
        console.log(`${character2.NOME} ganhou +1 ponto de turbo! 🚀`);
    } else {
        console.log("Confronto empatado! Nenhum ponto foi perdido.");
    }
}

async function playRaceEngine(character1, character2){
    for(let round = 1; round <= 5; round++){
        console.log(`🏁 Rodada ${round}`);
        
        // soretar bloco
        let block = await getRandonBlock();
        console.log(`Bloco: ${block}`);
        
        // rolar os dados
        let diceResult1 = await rollDice()
        let diceResult2 = await rollDice()

        //teste de habilidade
        let totalTestSkill1 = 0;
        let totalTestSkill2 = 0;

        if(block === "RETA"){
            totalTestSkill1 = diceResult1 + character1.VELOCIDADE;
            totalTestSkill2 = diceResult2 + character2.VELOCIDADE;
            // console.log(`${player1.NOME} 🎲 rolou um dado de ${block} ${diceResult1}`);
            // console.log(`${player2.NOME} 🎲 rolou um dado de ${block} ${diceResult2}`);

            await logRollResult(character1.NOME, "velocidade", diceResult1,character1.VELOCIDADE);
            await logRollResult(character2.NOME, "velocidade", diceResult2,character2.VELOCIDADE);
            
        }
        if(block === "CURVA"){
            totalTestSkill1 = diceResult1 + character1.MANOBRABILIDADE;
            totalTestSkill2 = diceResult2 + character2.MANOBRABILIDADE;

            await logRollResult(character1.NOME, "manobrabilidade", diceResult1,character1.MANOBRABILIDADE);
            await logRollResult(character2.NOME, "manobrabilidade", diceResult2,character2.MANOBRABILIDADE);
        }
        if(block === "CONFRONTO"){
            handleConfronto(character1, character2, diceResult1, diceResult2);

            // let powerResult1 = diceResult1 + character1.PODER;
            // let powerResult2 = diceResult2 + character2.PODER;

            // console.log(`${character1.NOME} confrontou com ${character2.NOME}!
            //    🥊 `);
            // await logRollResult(character1.NOME, "poder", diceResult1,character1.PODER);
            // await logRollResult(character2.NOME, "poder", diceResult2,character2.PODER);

            // const itens = [
            //     { nome: "casco 🐢", PONTOS: -1},
            //     { nome: "bomba 💣", PONTOS: -2 }
            // ];

            // const itemSorteado = itens[Math.floor(Math.random() * itens.length)];
            // console.log(`Item sorteado: ${itemSorteado.nome}`);
            
            
            // if(powerResult1 > powerResult2 && character2.PONTOS > 0){
            //     console.log(`${character1.NOME} venceu o confronto! ${character2.NOME} perdeu 1 ponto 🐢`);
            //     character2.PONTOS--;
            // }
            // if(powerResult2 > powerResult1 && character1.PONTOS > 0){
            //     console.log(`${character2.NOME} venceu o confronto! ${character1.NOME} perdeu 1 ponto 🐢`);
            //     character1.PONTOS--;
            // }
                         
            // console.log(powerResult1 === powerResult2 ? "Confronto empatado! Nenhum ponto foi perdido." : "");
                
            }
            //Verificando o vencedor
            if(totalTestSkill1 > totalTestSkill2){
                console.log(`${character1.NOME} marcou um ponto!`);
                character1.PONTOS++;
            }else if(totalTestSkill2 > totalTestSkill1){
                console.log(`${character2.NOME} marcou um ponto!`);
                character2.PONTOS++;
            }
        }
        

        console.log("----------------------------------------------");
};

async function declareWinner(character1, character2){
    console.log("Resultado final: ");
    console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`);
    console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`);
    
    if(character1.PONTOS > character2.PONTOS){
        console.log(`\n${character1.NOME} Venceu a corrida! Parabéns! 🏆`);
        
    }else if(character2.PONTOS > character1.PONTOS){
        console.log(`\n${character2.NOME} Venceu a corrida! Parabéns! 🏆`);
    }else{
        console.log("A corrida terminou em empate.");
        
    }
}

(async function main() {
    console.log(
        `🏁🚨 Corrida entre ${player1.NOME} e ${player2.NOME} começando...\n`
    );

    await playRaceEngine(player1, player2);
    await declareWinner(player1, player2);
})();