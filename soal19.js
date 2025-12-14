//Terdapat inputan angka bilangan bulat yang ditampung oleh variable x, y, z. Cari nilai terbesar dan terkecil dari 
//ketiga angka tersebut dan tampilkan di console!
const prompt = require (`prompt-sync`)({sigint:true})
let x = Number(prompt("Masukkan nilai x:"));
let y = Number(prompt("Masukkan nilai y:"));
let z = Number(prompt("Masukkan nilai z:"));


let terbesar = Math.max(x, y, z);
let terkecil = Math.min(x, y, z);

console.log("Nilai terbesar : " + terbesar);
console.log("Nilai terkecil : " + terkecil);