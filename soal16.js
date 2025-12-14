//Terdapat inputan juara berupa angka 1 / 2 / 3 . (Ditampilkan ke console)
//Apabila diinput 1 maka muncul tulisan “Selamat Anda Juara Utama” 
//Apabila diinput 2 maka muncul tulisan “Selamat Anda Runner Up”
//Apabila diinput 3 maka muncul tulisan “Selamat Anda Juara Ketiga” 
//Selain itu maka akan muncul tulisan “Inputan Anda Salah"!
const prompt = require (`prompt-sync`)({sigint:true})
let juara = console.log(Number(prompt(`Juara? : `)))

if (juara === 1) {
  console.log("Selamat Anda Juara Utama");
} else if (juara === 2) {
  console.log("Selamat Anda Runner Up");
} else if (juara === 3) {
  console.log("Selamat Anda Juara Ketiga");
} else {
  console.log("Inputan Anda Salah!");
}