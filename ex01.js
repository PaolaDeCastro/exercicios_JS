const prompt = require("prompt-sync")();

const numero = Number(prompt("Digite um numero:"));

if(isNaN(numero)){
    alert("Digite um número válido:");
}

if(numero % 2 === 0){
    console.log("É um número par!");
}else{
    console.log("É um número ímpar!");
}