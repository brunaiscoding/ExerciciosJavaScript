let contador = 0;

function contar() {
    contador++;
    document.getElementById("mensagem").innerText =
        "Você clicou " + contador + " vezes no botão";
}

function zerar() {
    contador = 0;
    document.getElementById("mensagem").innerText =
        "Você clicou 0 vezes no botão";
}
