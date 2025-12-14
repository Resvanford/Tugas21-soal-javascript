const prompt = require (`prompt-sync`)({sigint:true})
//Buatlah variabel a = 8.3, c=”3.2” kemudian tampilkan kan operasikan dengan contoh format seperti berikut 
//dengan menggunakan operator aritmatika! (Untuk operator mod silahkan konversikan ke interger terlebih 
//dahulu)
//8.3 + 3.2 = 11.5
//8.3 – 3.2 = 5.1
//8.3 x 3.2 = 25.56
//8.3 / 3.2 = 2.59375
//8 % 3 = 2


let a = 8.3;
let c = "3.2";
let b = parseFloat(c);

console.log(a + " + " + b + " = " + (a + b));
console.log(a + " - " + b + " = " + (a - b));
console.log(a + " x " + b + " = " + (a * b));
console.log(a + " / " + b + " = " + (a / b));

console.log(parseInt(a) + " % " + parseInt(b) + " = " + (parseInt(a) % parseInt(b)));