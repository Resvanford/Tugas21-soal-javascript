//Terdapat inputan suatu huruf dari A-Z, tentukan apakah huruf yang diinput tersebut termasuk vokal atau 
//konsonan atau bukan berupa huruf
const prompt = require (`prompt-sync`)({sigint:true})

let input = prompt("Masukkan satu huruf:");

if (input.length === 1) {
  let huruf = input.toLowerCase();

  if (huruf >= "a" && huruf <= "z") {
    if (
      huruf === "a" ||
      huruf === "i" ||
      huruf === "u" ||
      huruf === "e" ||
      huruf === "o"
    ) {
      console.log("Huruf vokal");
    } else {
      console.log("Huruf konsonan");
    }
  } else {
    console.log("Bukan huruf");
  }
} else {
  console.log("Input tidak valid");
}
