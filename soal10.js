const prompt = require (`prompt-sync`)({sigint:true})
//Terdapat inputan berupa judul buku, penerbit, jumlah buku, dan tanggal pembelian kemudian inputan tersebut 
//ditampilkan dengan contoh sebagai berikut:
//Judul Buku : Pelangi Biru
//Penerbit : Erlangga
//Jumlah Buku : 20
//Tanggal Pembelian : 10 Nopember 2021

let judul = "Pelangi Biru";
let penerbit = "Erlangga";
let jumlah = 20;
let tanggal = "10 November 2021";

console.log("Judul Buku : " + judul);
console.log("Penerbit : " + penerbit);
console.log("Jumlah Buku : " + jumlah);
console.log("Tanggal Pembelian : " + tanggal);