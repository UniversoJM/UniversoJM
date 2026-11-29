// o login guarda o nome no sessionStorage, então se ele existe a pessoa está logada
function atualizarMenu() {
    var logado = sessionStorage.NOME_USUARIO != null;

    document.getElementById("link-conta").classList.toggle("escondido", logado);
    document.getElementById("btn-sair").classList.toggle("escondido", !logado);
}

// limpa a sessão e volta pra home
function sair() {
    sessionStorage.clear();
    window.location = "/index.html";
}

atualizarMenu();