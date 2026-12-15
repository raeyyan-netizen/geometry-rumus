const prompt = require("prompt-sync")({ sigint: true });
console.log("=============================");
console.log("KALKULATOR SETENGAH LINGKARAN");
console.log("=============================");

let jari = Number(prompt("Masukkan jari-jari: "));

let luas = (3.14 * jari * jari) / 2;
let keliling = 3.14 * jari + (2 * jari);

console.log(`
Luas setengah lingkaran : ${luas} cm2
Keliling setengah lingkaran : ${keliling} cm
`);