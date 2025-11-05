const nome = document.getElementById("nome");
const botao = document.getElementById("btnEnviar");
const p = document.getElementById("mensagem");

botao.addEventListener("click", function(){
    const nomeDigitado = nome.value.trim();

    if(nomeDigitado === ""){
        p.textContent = "preencha o campo!";
        p.style.color = "red";
    }else{
        p.textContent = "Olá, " + nome + "!";
        p.style.color = "green";
    }
})