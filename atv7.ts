const teclado = require(`prompt-sync`)();
const n : number = (teclado(`Digite um número inteiro positivo: `));
if (n > 0) {
    for (let i = 1; i <= n; i++) {
        console.log(`${i} ${i * i} ${i * i * i}`);
    }
} else {
    console.log(`número inválido`);
}