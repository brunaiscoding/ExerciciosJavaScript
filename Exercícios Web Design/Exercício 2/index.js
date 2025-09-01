function somar() {
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    if (n1 === "" || n2 === "") {
        alert("Preencha os dois campos!");
        return;
    }

    let soma = parseFloat(n1) + parseFloat(n2);
    document.getElementById("resultado").innerText = "Resultado: " + soma;
}
