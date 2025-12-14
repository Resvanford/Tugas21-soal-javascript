const prompt = require (`prompt-sync`)({sigint:true})
//Buatlah untuk memasukkan nilai siswa dengan inputan siswa dan nilai (rentang nilai 0-100) kemudian tentukan 
//grade dari siswa tersebut yaitu A=90-100, B=80-90, C=70-80, D=60-70, E<60, dan hasilnya ditampilkan di konsol

let nilai = 85;
let grade;
nilai = console.log(Number(prompt(`Masukkan nilai : `)))

if (nilai >= 90 && nilai <= 100) {
  grade = "A";
} else if (nilai >= 80) {
  grade = "B";
} else if (nilai >= 70) {
  grade = "C";
} else if (nilai >= 60) {
  grade = "D";
} else {
  grade = "E";
}

console.log("Grade : " + grade);