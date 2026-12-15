const prompt = require("prompt-sync")({ sigint: true });
console.log('========================')
console.log("KALKULATOR JAJAR GENJANG");
console.log("========================");


let alas = Number(prompt("Masukkan alas : "))
let tinggi = Number(prompt("Masukkan tinggi : "))
let sisi = Number(prompt("Masukkan sisi miring : "))


let luas =  alas * tinggi
let keliling = 2 * (alas + sisi)


console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)