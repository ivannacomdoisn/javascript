let numero = 20

let numero2 // criação da variável
numero2 = 30 // atribuição de um valor

numero2 = 60 // reatribuição de valores

let texto = "Qualquer" // Type String
let booleano = false // ou true 
let indefinido // undefined
let nulo = null // nulo
let hexadecimais = ["#0x00", "#0x1A", "#0x2F"]; // arrays
let usuario = {
    nome: "Fulano",
    cpf: "1234567891011",
    idade: 23,
    email: "email@gmail.com"
} // objeto

console.log(typeof usuario);


//Operadores

//Soma

let soma = numero + numero2
let numero3 = "20"
let soma2 = numero + numero3 //Concatenação do jeito PAIA
console.log(soma2);



//Subtração

let sub = numero - numero3
console.log(sub);


//Mutiplicação

let mult = numero * numero2
console.log(mult);

//Divisão

let div = numero/numero2
console.log(div);

//Concatenar com template string

let nome = "Robervaldo"
console.log(`Bem vinde, ${nome}`);

console.log(`O resultado da soma é : ${soma}`);
console.log(`O resultado da subtração é : ${sub}`);
console.log(`O resultado da mult é : ${mult}`);
console.log(`O resultado da divisão é : ${div.toFixed(3)}`);





