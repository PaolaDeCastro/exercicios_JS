const botao = document.getElementById("contador");
const paragrafo = document.getElementById("msg");

let contador = 0;

botao.addEventListener("click", function(){
    contador++;
    paragrafo.textContent = `Você clicou ${contador} vezes!`;
})