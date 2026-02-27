function adicionar(valor) {
    document.getElementById("resultado").value += valor;
}

function limpar() {
    document.getElementById("resultado").value = "";
}

function calcular() {
    try {
        let resultado = eval(document.getElementById("resultado").value);
        document.getElementById("resultado").value = resultado;
    } catch {
        alert("Erro na conta!");
    }
}