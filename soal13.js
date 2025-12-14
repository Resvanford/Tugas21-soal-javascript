////Terdapat inputan berupa harga suatu makanan, carilah harga suatu makanan tersebut setelah ditambahkan 
//pajak sebesar 10% dan fee sebesar 5% dari harga makanan tersebut! Tampilkan harga, pajak, fee dan harga 
//yang harus dibayar konsumen!
////Contoh hasil:
//Harga makanan : 15000
//Pajak : 1500
//Fee : 750
//Harga bayar : 17250

let  harga = console.log(Number(prompt(`Masukkan harga : `)))
let pajak = harga * 0.10;
let   fee = harga * 0.05;
let totalBayar = harga + pajak + fee;

console.log("Harga makanan : " + harga);
console.log("Pajak : " + pajak);
console.log("Fee : " + fee);
console.log("Harga bayar : " + totalBayar);