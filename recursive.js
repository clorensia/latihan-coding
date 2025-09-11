// Kalian diminta untuk membuat sebuah fungsi sumOfArray dimana ia akan menghitung total dari sebuah array of number, fungsi tersebut memiliki spesifikasi sebagai berikut:

// fungsi harus ditulis menggunakan recursive
// memiliki 1 parameter:
// arr [Array] => array of number yang nanti kita akan cari jumlahnya
// return value [Number] => nilai kembalian berupa sebuah Number
// Untuk mempermudah proses pengerjaan kamu dapat menggunakan code template dibawah ini

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [0, 3, 1, 10, 22];

function sumOfArray(arr) {
  // Base case: kalau array kosong, return 0
  if (arr.length === 0) return 0;
  // Recursive case: ambil elemen pertama + jumlah sisa array
  return arr[0] + sumOfArray(arr.slice(1));
}

console.log(sumOfArray(arr1)); // 15
console.log(sumOfArray(arr2)); // 36
// Soal - 02
// Pada soal sebelumnya kamu diminta untuk membuat sebuah fungsi untuk mencari total sebuah "array of number", pada soal kali ini kamu diminta untuk membuat sebuah fungsi yang mana akan memberikan jumlah angka yang nilainya melebihi nilai rata-rata. Berikut merupakan langkah-langkah yang dapat kalian gunakan untuk menyelesaikan masalah tersebut:

// pastikan bahwa array yang kalian gunakan pada soal-01 dan soal-02 itu identik atau sama
// cari nilai rata-rata menggunakan fungsi yang sudah kalian buat pada soal-01
// buat sebuah funsi yang mana memiliki 2 parameter
// arr [Array] => array of number
// avg [Number] => nilai rata-rata
// fungsi pada soal-2 akan melakukan checking terhadap tiap-tiap nilai apakah ia melebihi nilai rata-rata atau tidak
// langkah terakhir adalah mengembalikan jumlah dari nilai yang melebihi nilai rata-rata
// Untuk mempermudah pengerjaan kami sudah menyediakan code template

const avg1 = sumOfArray(arr1) / arr1.length; // 15 / 5 = 3
const avg2 = sumOfArray(arr2) / arr2.length; // 36 / 5 = 7.2

function countAboveAvg(arr, avg) {
  if (arr.length === 0) return 0;
  const countRest = countAboveAvg(arr.slice(1), avg);
  return arr[0] > avg ? 1 + countRest : countRest;
}

const totalAboveAvg1 = countAboveAvg(arr1, avg1);
const totalAboveAvg2 = countAboveAvg(arr2, avg2);

console.log(totalAboveAvg1); // 2 → [4,5] > 3
console.log(totalAboveAvg2); // 2 → [10,22] > 7.2
// Soal - 03
// Kalian diminta untuk membuat fungsi yang mana akan mencari sebuah nilai didalam array of number, fungsi tersebut memiliki spesifikasi sebagai berikut:

// fungsi harus ditulis menggunakan recursive
// memiliki 2 parameter:
// arr [Array] => array of number yang nanti akan kita cari value-nya
// num [Number] => angka yang hendak kita cari
// return value:
// apabila kita tidak menemukan angka tersebut maka kita akan mengembalikan "angka tidak ditemukan"
// apabila kita menemukan angka tersebut maka kita akan mengembalikan "angka ditemukan pada index: $INDEX"
const arr = [1, 2, 3, 4, 5];

function searchInArray(arr, num, index = 0) {
  // Base case: sudah sampai akhir array → tidak ketemu
  if (index >= arr.length) return "angka tidak ditemukan";
  // Base case: ketemu!
  if (arr[index] === num) return `angka ditemukan pada index: ${index}`;
  // Recursive: cek index berikutnya
  return searchInArray(arr, num, index + 1);
}

console.log(searchInArray(arr, 6)); // "angka tidak ditemukan"
console.log(searchInArray(arr, 1)); // "angka ditemukan pada index: 0"
console.log(searchInArray(arr, 8)); // "angka tidak ditemukan"// Soal - 04
// Kalian diminta untuk membuat fungsi yang mana nantinya akan mencetak sebuah piramida alfabet, fungsi tersebut memiliki spesifikasi sebagai berikut:

// fungsi harus ditulis menggunakan recursive

// ia memiliki 2 parameter:

// tipe data yang dimiliki keduanya adalah Number
// nilai dari 2 parameter tersebut dianjurkan sama
// bentuk segitiga dapat kalian cetak menggunakan console.log didalam fungsi trianglePattern

// kalian hanya diperbolehkan untuk membuat "1 BUAH TRADITIONAL LOOP", hal ini untuk mempermudah kalian dalam proses penyelesaian tugas.

// akan tetapi kalian juga diperbolehkan untuk menyelesaikan soal ini tanpa menggunakan traditional loop

function trianglePattern(n, current = 1) {
  // Base case: sudah cetak semua baris
  if (current > n) return;

  // Fungsi rekursif dalam untuk cetak spasi
  function printSpaces(spaces) {
    if (spaces <= 0) return "";
    return " " + printSpaces(spaces - 1);
  }

  // Fungsi rekursif dalam untuk cetak huruf
  function printLetters(start, count) {
    if (count <= 0) return "";
    return String.fromCharCode(65 + start) + printLetters(start + 1, count - 1);
  }

  // Hitung jumlah spasi di depan
  const spaces = printSpaces(n - current);
  // Cetak huruf mulai dari (current - 1) sebanyak 'current' huruf
  const letters = printLetters(current - 1, current);

  console.log(spaces + letters);

  // Rekursif ke baris berikutnya
  trianglePattern(n, current + 1);
}

const first = 5;
const second = 3;
const third = 4; // ❗ Perhatian: di soal third=2, tapi output contoh third punya 4 baris? Aku ikutin contoh output.

console.log("// FIRST");
trianglePattern(first);

console.log("// SECOND");
trianglePattern(second);

console.log("// THIRD");
trianglePattern(third);



// Expected Result
// Soal - 01
// 15
// 36
// Soal - 02
// 2 // Ada 3 elemen yang melebihi atau sama dengan nilai rata-rata yaitu 4 dan 5
// 2 // Ada 3 elemen yang melebihi atau sama dengan nilai rata-rata yaitu 10 dan 22
// Soal - 03
// "angka tidak ditemukan"
// "angka ditemukan pada index: 0"
// "angka tidak ditemukan"
// Soal - 04
// // FIRST
// "    A"
// "   BC"
// "  CDE"
// " DEFG"
// "EFGHI"
// // SECOND
// "  A"
// " BC"
// "CDE"
// // THRID
// "   A"
// "  BC"
// " CDE"
// "DEFG"
