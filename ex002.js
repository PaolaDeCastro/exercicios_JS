function calcularMedia(numeros){
    if(numeros.length === 0){
        console.log("Lista vazia, informe as notas!");
        return;
    }

   const soma = numeros.reduce((valorAtual, acumulador)=> valorAtual + acumulador, 0);
   const media = soma/numeros.length;

   return media.toFixed(2);
}

const notas = [8, 7.5, 9, 10];
const resultado = calcularMedia(notas);

console.log("A média é: ", resultado);