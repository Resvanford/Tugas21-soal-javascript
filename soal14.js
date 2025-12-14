//Terdapat inputan berupa angka sembarang, apabila angka lebih dari 100 maka keluar tulisan di console “Nilai 
//kamu sempurna!”
const prompt = require (`prompt-sync`)({sigint:true})

let nilai = console.log(Number(prompt(`Masukkan nilai : `)))

if (nilai > 100) {
  console.log("Nilai kamu sempurna!");
}