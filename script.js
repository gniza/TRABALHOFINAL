function darBoasVindas() {
    let nome = prompt("Qual é o seu nome?");
    let texto = document.getElementById("boas-vindas");

    if (nome == null || nome == "") {
        texto.textContent = "Olá, visitante! Seja bem-vindo ao meu portfólio.";
    } else {
        texto.textContent = "Olá, " + nome + "! Seja bem-vindo ao meu portfólio.";
    }
}

function mostrarHabilidades() {
    let lista = document.getElementById("lista-habilidades");

    if (lista.style.display == "block") {
        lista.style.display = "none";
    } else {
        lista.style.display = "block";
    }
}

function contarProjetos() {
    let projetos = document.getElementsByClassName("projeto");
    let texto = document.getElementById("total-projetos");

    texto.textContent = "Eu já fiz " + projetos.length + " projetos!";
}

function mostrarEmail() {
    let email = document.getElementById("email");

    email.textContent = "gabrielniza83@gmail.com";
}
