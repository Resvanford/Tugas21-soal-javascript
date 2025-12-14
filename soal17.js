//Terdapat inputan data berupa total harga barang, jikalau harga barang lebih dari sama dengan 200rb maka akan 
//mendapat diskon berupa 7.5% dari harga barang. Tampilkan hasil dari diskon dan total barang yang harus 
//dibayar!
const prompt = require (`prompt-sync`)({sigint:true})
let totalHarga = Number(prompt("Masukkan total harga barang:"));
let diskon = 0;
let totalBayar;

if (totalHarga >= 200000) {
  diskon = totalHarga * 0.075;
}

totalBayar = totalHarga - diskon;

console.log("Diskon : " + diskon);
console.log("Total Bayar : " + totalBayar);