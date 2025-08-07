const teclado = require(`prompt-sync`)();

let n : number = parseInt(teclado(`Quantos números você vai digitar? `));

for (let i = 0; i < n; i++) {
    let x : number = parseInt(teclado(`Digite o ${i + 1}º número: `));
    if (x >= 10 && x <= 20){
console.log(`Número ${x} está in`);
}
else {
console.log(`Número ${x} está out`);    
}   
}