//Terdapat inputan kode 5 digit angka, apabila kode yang diinput adalah 78821 maka muncul tulisan “You are 
//authenticated” selain itu makan muncul “You have no access” . (Tampilkan di console)
const prompt = require (`prompt-sync`)({sigint:true})

let kode = console.log(Number(prompt(`Masukkan kode 5 digit : `)))

if (kode === 78821) {
  console.log("You are authenticated");
} else {
  console.log("You have no access");
}