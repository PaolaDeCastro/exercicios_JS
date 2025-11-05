const botao = document.getElementById("botao");
const p = document.getElementById("contador");

botao.addEventListener("click", function(){
    let contador = 0;

    p.textContent = "Contador: " + contador;

    const intervalo = setInterval(() => {
        contador++;
        p.textContent = "Contador: " + contador;

        if(contador === 10){
            clearInterval(intervalo);
        }
        
    }, 1000);
})