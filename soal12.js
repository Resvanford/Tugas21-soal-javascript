//Buatlah program dari rumus volume dan luas permukaan dari suatu bola dengan inputan berupa jari-jari
//Volume = 4/3 x PI * r3
//luas permukaan = 4 x PI x r2

let r = 7;
let pi = Math.PI;

let volume = (4 / 3) * pi * r * r * r;
let luasPermukaan = 4 * pi * r * r;

console.log("Volume Bola : " + volume);
console.log("Luas Permukaan Bola : " + luasPermukaan);