const prompt = require (`prompt-sync`)({sigint:true})
//Buatlah program dari rumus luas dan keliling persegi panjang dengan inputan berupa panjang dan lebar!
//Luas = p * l Keliling = 2 x (p + l)

let panjang = 10;
let lebar = 5;

luas = panjang * lebar;
keliling = 2 * (panjang + lebar);

console.log(Number("Luas : " + luas));
console.log(Number("Keliling : " + keliling));