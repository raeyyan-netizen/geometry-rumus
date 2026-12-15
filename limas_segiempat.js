const prompt = require("prompt-sync")({ sigint: true });

console.log('==========================')
console.log("KALKULATOR LIMAS SEGIEMPAT");
console.log("==========================");

let s = Number(prompt("Sisi alas : "));
let t = Number(prompt("Tinggi : "));
let tSisi = Number(prompt("Tinggi sisi tegak : "));

let luasAlas = s * s;
let luasSisi = 4 * (0.5 * s * tSisi);
let luas = luasAlas + luasSisi;
let volume = (1 / 3) * luasAlas * t;

console.log(`
Luas Permukaan : ${luas} cm2
Volume         : ${volume} cm3`);