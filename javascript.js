
let resultado = document.getElementById("resultado");

let expressao = "";


document.querySelectorAll(".numero").forEach(botao => {
    botao.addEventListener("click", () => {
        expressao += botao.innerText;
        resultado.innerText = expressao;
    });
});


document.querySelectorAll(".operadores").forEach(botao => {
    botao.addEventListener("click", () => {
        if (botao.id === "limpar") {
            expressao = "";
            resultado.innerText = "0";
        } else {
            expressao += botao.innerText;
            resultado.innerText = expressao;
        }
    });
});


document.getElementById("igual").addEventListener("click", () => {
    try {
        expressao = eval(expressao);
        resultado.innerText = expressao;
    } catch {
        resultado.innerText = "Erro";
        expressao = "";
    }
});
