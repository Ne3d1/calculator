const inputone = document.getElementById("enter");
const inputtwo = document.getElementById("number");
const resultado = document.getElementById("resultado");
const button = document.getElementById("calcular");
const operation = document.getElementById("operation");
const moveup = document.getElementById("up");

Start();

button.addEventListener("click", () => {
    if (inputone.value === "" || inputtwo.value === "") {
        resultado.textContent = "Por favor, rellena ambos campos";
        resultado.style.color = "#ff6b6b";
        return;
    }

    resultado.style.color = "azure";
    const valueone = Number(inputone.value);
    const valuetwo = Number(inputtwo.value);
    const op = operation.value;

    if (op === "+") {
        resultado.textContent = valueone + valuetwo;
    } else if (op === "-") {
        resultado.textContent = valueone - valuetwo;
    } else if (op === "*") {
        resultado.textContent = valueone * valuetwo;
    } else if (op === "/") {
        if (valuetwo === 0) {
            resultado.textContent = "No se puede dividir entre 0";
            resultado.style.color = "#ff6b6b";
            return;
        }
        resultado.textContent = valueone / valuetwo, 2;
    }

    localStorage.setItem("value-1", valueone);
    localStorage.setItem("value-2", valuetwo);
    localStorage.setItem("resultado", resultado.textContent);
    localStorage.setItem("op", op);
});

moveup.addEventListener("click", () => {
    const valorActual = resultado.textContent?.trim() || "";
    
    if (valorActual !== "" && !isNaN(valorActual)) {
        inputone.value = valorActual;
        localStorage.setItem("value-1", Number(valorActual));
    }

    resultado.textContent = "RESULTADO";
    localStorage.setItem("resultado", "RESULTADO");
});


function Start() {
    inputone.value = localStorage.getItem("value-1") || "";
    inputtwo.value = localStorage.getItem("value-2") || "";
    operation.value = localStorage.getItem("op") || "+";
    resultado.textContent = localStorage.getItem("resultado") || "RESULTADO";
}