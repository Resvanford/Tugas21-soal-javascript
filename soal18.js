//Terdapat berupa inputan bilangan bulat, kemudian dicek apakah bilangan tersebut adalah berupa kelipatan dari 
//7, jikalau bukan kelipatan 7 tampilkan “Anda belum beruntung”
const prompt = require (`prompt-sync`)({sigint:true})
let angka = console.log(Number(prompt(`Masukkan nilai : `)))

if (angka % 7 === 0) {
  console.log("Anda beruntung");
} else {
  console.log("Anda belum beruntung");
}