function saudar() {
    let nome = document.getElementById("nome").value;
    if (nome === "") {
        alert("Digite um nome!");
        return;
    }
    document.getElementById("mensagem").innerText =
        "Bem vindo ao mundo do JavaScript, " + nome;
}
