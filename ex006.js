const botaodiv = document.getElementById("div");
const botao2 = document.getElementById("botao");

botaodiv.addEventListener("click", function(){
    alert("Você clicou na div!");
});

botao2.addEventListener("click", function(){
    alert("Você clicou no botao!");
    event.stopPropagation();
});