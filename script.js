const carros = ["Fusca", "Sivic", "Corolla", "Gol", "Onix"];

let i = 0;
let continuar;

do {
    console.log("Carro:", carros[i]);
    continuar = prompt("Deseja ver o próximo carro? (s/n)");
    i++;
} while (continuar === "s" && i < carros.length);
console.log("Loop encerrado");