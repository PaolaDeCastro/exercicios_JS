const campo = document.getElementById("campo");
const botao = document.getElementById("botao");
const lista = document.getElementById("lista");

botao.addEventListener("click", function(){
    const texto = campo.value.trim();

    if(texto == ""){
        alert("Digite um item antes de adicionar!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = texto;

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Remover";
    botaoRemover.addEventListener("click", function(){
        lista.removeChild(li);
    });

    li.appendChild(botaoRemover);
    lista.appendChild(li);
    campo.value = "";
    campo.focus();

    
});