const teclado = require(`prompt-sync`)();

let n: number = parseInt(teclado(`Digite um número para calcular o fatorial: `));
let fatorial: number = 1;
for (let i = n; i > 0; i--) {
    fatorial *= i;
}
console.log(`O fatorial de ${n} é ${fatorial}.`);