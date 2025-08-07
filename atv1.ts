const  teclado = require (`prompt-sync`)();
 
const x : number = parseInt(teclado(`Digite um valor inteiro entre 1 e 1000: `));

for (let i = 1; i <= x; i++) {
    if (i % 2 !== 0) 
    console.log(i);
}