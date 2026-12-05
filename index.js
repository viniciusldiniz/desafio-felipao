//Objetivo
//Crie uma variável para armazenar o nome e a quantidade de experiência
//(XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:


let nomedoHeroi = ("Digite o nome do herói: ");
let quantidadedeXP = ("Digite a quantidade de XP do herói: ");

let nivelHeroi;

if (quantidadedeXP <= 1000) {
    nivel = "Ferro";
} else if (quantidadedeXP <= 2000) {
    nivel = "Bronze";
} else if (quantidadedeXP <= 5000) {
    nivel = "Prata";
} else if (quantidadedeXP <= 7000) {
    nivel = "Ouro";
} else if (quantidadedeXP <= 8000) {
    nivel = "Platina";
} else if (quantidadedeXP <= 9000) {
    nivel = "Ascendente";
} else if (quantidadedeXP <= 10000) {
    nivel = "Imortal";
} else {
    nivel = "Radiante";
}

console.log(`O Herói de nome ${nomedoHeroi} está no nível de ${nivel}`);