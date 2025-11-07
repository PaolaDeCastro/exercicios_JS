const botao = document.getElementById("botao");
const p = document.getElementById("mensagem");

botao.addEventListener("mouseover", function(){
    p.textContent = "Você passou o mouse aqui!";
})