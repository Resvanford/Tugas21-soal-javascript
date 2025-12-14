const prompt = require(`prompt-sync`)({sigint:true})

//Buatlah variable namaSiswa isi dengan teks, ukuranSepatu dengan angka, rataRapor dengan angka dua digit di 
//belakang koma, statusLulus dengan tipe boolean(true false) kemudian isi variabel tersebut sesuai dengan 
//tipenya masing-masing (isi data bebas), kemudian tampilkan variable tersebut di konsol dan di web browser 
//dengan tampilan contoh sebagai berikut:
//Nama : Budimansah
//Ukuran Sepatu : 38
//Nilai Rapor : 82.87
//Kelulusan : false

let namaSiswa, ukuranSepatu, rataRapor, statusLulus
namaSiswa = `M. Resvanza Pratama Hermawan`
ukuranSepatu = 35
rataRapor = 84.75
Kelulusan = true
console.log(`Nama :` + namaSiswa)
console.log(`Ukuran Sepatu :` + ukuranSepatu)
console.log(`Rata Rapor :` + rataRapor)
console.log(`Kelulusan :` + Kelulusan)
