const imagem = document.getElementById("imagem");

const imagem1 = "mario1.png";
const imagem2 = "mario2.png";

imagem.addEventListener("click", function(){
    if(imagem.src.includes(imagem1)){
        imagem.src = imagem2;
    }else{
        imagem.src = imagem1;
    }
});