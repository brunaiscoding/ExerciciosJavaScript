function mostrarQuadrados() {
    let numeros = [];
    for (let i = 1; i <= 5; i++) {
        let valor = document.getElementById("n" + i).value;
        if (valor === "") {
            alert("Preencha todos os campos!");
            return;
        }
        numeros.push(Math.pow(valor, 2));
    }
    document.getElementById("resultado").innerText =
        "Quadrados: " + numeros.join(", ");
}
