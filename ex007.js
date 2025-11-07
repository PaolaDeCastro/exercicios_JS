const link = document.getElementById("link");

function bloquearLink(event){
    event.preventDefault();
    alert("LINK DESATIVADO!");

    link.removeEventListener("click", bloquearLink);
}

link.addEventListener("click", bloquearLink);