// Soal 1: Menghitung Frekuensi Karakter dalam String yang Berbeda
// Soal: Buatlah sebuah program JavaScript untuk menghitung frekuensi setiap karakter dalam sebuah string "javascript". Hasilnya harus disimpan dalam sebuah objek, di mana kunci adalah karakter dan nilai adalah jumlah kemunculannya.
// Jawaban:
const text = "javascript";
let charFrequency1 = {}; // Mendefinisikan objek kosong untuk menyimpan frekuensi [3]

// Loop melalui setiap karakter dalam string
for (let char of text) { // Menggunakan loop for...of untuk iterasi [4]
    // Memeriksa apakah karakter sudah ada sebagai kunci dalam objek
    // Jika ada, tambahkan 1 ke nilainya. Jika belum ada, inisialisasi dengan 0 lalu tambahkan 1 [5]
    charFrequency1[char] = (charFrequency1[char] || 0) + 1;
}

console.log(charFrequency1);
// Output yang diharapkan: { j: 1, a: 2, v: 1, s: 2, c: 1, r: 1, i: 1, p: 1, t: 1 }
// Penjelasan: Pada soal ini, kita menggunakan objek (charFrequency) sebagai struktur data untuk menyimpan hasil perhitungan. Setiap properti objek (char) akan menyimpan karakter unik dari string sebagai kuncinya, dan nilai properti tersebut akan menyimpan jumlah kemunculan karakter tersebut.
// Loop for...of digunakan untuk mengiterasi setiap char (karakter) dalam string text. Di dalam loop, baris charFrequency[char] = (charFrequency[char] || 0) + 1; adalah inti dari logika penghitungan. Ekspresi (charFrequency[char] || 0) berarti "ambil nilai charFrequency[char] jika sudah ada; jika charFrequency[char] adalah undefined (yaitu, karakter belum pernah ditemui), gunakan 0 sebagai gantinya." Kemudian, nilai tersebut diincrement + 1. Ini memastikan bahwa setiap kali karakter ditemui, hitungannya diperbarui dengan benar.

// --------------------------------------------------------------------------------
// Soal 2: Menghitung Frekuensi Angka dalam Array
// Soal: Diberikan sebuah array angka const data =;. Buatlah program untuk menghitung frekuensi kemunculan setiap angka dalam array tersebut dan simpan hasilnya dalam sebuah objek.
// Jawaban:
const data = [6, 6, 6, 7, 7, 8, 8, 9];
let numberCounts = {}; // Mendefinisikan objek kosong [3]

// Loop melalui setiap elemen (angka) dalam array
for (let num of data) { // Array adalah tipe data yang dapat menampung banyak data [4, 6]
    numberCounts[num] = (numberCounts[num] || 0) + 1;
}

console.log(numberCounts);
// Output yang diharapkan: { '2': 2, '5': 3, '8': 2, '10': 1 }
// Penjelasan: Konsepnya sangat mirip dengan Soal 1, namun kali ini kita mengaplikasikannya pada array angka. Array adalah tipe data yang dapat menyimpan banyak data dalam satu variabel. Kita menggunakan loop for...of untuk mengiterasi setiap num (angka) dalam array data. Logika (numberCounts[num] || 0) + 1; tetap sama: jika angka sudah ada di objek numberCounts, nilainya diincrement; jika belum, nilainya diinisialisasi ke 1. Ini menunjukkan bagaimana objek dapat digunakan untuk melacak frekuensi elemen dalam koleksi data.

// --------------------------------------------------------------------------------
// Soal 3: Menghitung Frekuensi Kata dalam Kalimat (dengan normalisasi)
// Soal: Buatlah sebuah program yang menghitung frekuensi setiap kata dalam kalimat berikut: "Belajar JavaScript itu Menyenangkan Belajar Setiap Hari". Pastikan untuk memperlakukan kata-kata tidak case-sensitif (misalnya, "Belajar" dan "belajar" dihitung sebagai kata yang sama).
// Jawaban:
const sentence = "Belajar JavaScript itu Menyenangkan Belajar Setiap Hari";
let wordCounts = {}; // Mendefinisikan objek kosong [3]

// Mengubah kalimat menjadi huruf kecil dan memisahnya menjadi array kata-kata
const words = sentence.toLowerCase().split(' '); // String method (bukan dari sumber, ini pengetahuan umum JS)

// Loop melalui setiap kata dalam array kata-kata
for (let word of words) {
    wordCounts[word] = (wordCounts[word] || 0) + 1;
}

console.log(wordCounts);
/* Output yang diharapkan:
{
  'belajar': 2,
  'javascript': 1,
  'itu': 1,
  'menyenangkan': 1,
  'setiap': 1,
  'hari': 1
}
*/
// Penjelasan: Soal ini sedikit lebih kompleks karena melibatkan langkah pre-processing pada string. Pertama, kalimat sentence diubah menjadi huruf kecil menggunakan toLowerCase() dan kemudian dipecah menjadi array kata-kata menggunakan split(' '). Langkah ini penting untuk memastikan bahwa "Belajar" dan "belajar" dianggap sebagai kata yang sama. Setelah array words terbentuk, proses penghitungan frekuensi menggunakan loop for...of dan objek wordCounts sama seperti soal-soal sebelumnya. Ini menunjukkan bagaimana manipulasi string dapat digabungkan dengan penggunaan objek dan perulangan untuk memecahkan masalah yang lebih spesifik.

// --------------------------------------------------------------------------------
// Soal 4: Menghitung Frekuensi Properti dalam Array of Object (Menggunakan reduce)
// Soal: Diberikan array of object yang merepresentasikan daftar mahasiswa dan jurusan mereka: const students = [{ name: "Alice", major: "Informatika" }, { name: "Bob", major: "Sistem Informasi" }, { name: "Charlie", major: "Informatika" }, { name: "David", major: "Desain Komunikasi Visual" }, { name: "Eve", major: "Sistem Informasi" }]; Buatlah program untuk menghitung berapa kali setiap jurusan muncul dalam daftar mahasiswa ini dan simpan hasilnya dalam sebuah objek.
// Jawaban:
const students = [
    { name: "Alice", major: "Informatika" },
    { name: "Bob", major: "Sistem Informasi" },
    { name: "Charlie", major: "Informatika" },
    { name: "David", major: "Desain Komunikasi Visual" },
    { name: "Eve", major: "Sistem Informasi" }
];

// Menggunakan metode reduce untuk menghitung frekuensi
const majorFrequency = students.reduce((accumulator, student) => { // Metode loop .reduce() [7, 11]
    const major = student.major; // Mengakses properti 'major' dari setiap objek [5]
    accumulator[major] = (accumulator[major] || 0) + 1; // Memperbarui nilai dalam objek akumulator [5]
    return accumulator; // Mengembalikan objek akumulator untuk iterasi berikutnya
}, {}); // Objek kosong {} sebagai nilai awal (initial value) untuk accumulator

console.log(majorFrequency);
/* Output yang diharapkan:
{
  'Informatika': 2,
  'Sistem Informasi': 2,
  'Desain Komunikasi Visual': 1
}
*/
// Penjelasan: Soal ini memperkenalkan konsep Array of Object, di mana sebuah array berisi beberapa objek sebagai elemennya. Setiap objek memiliki properti seperti name dan major.
// Untuk soal ini, kita menggunakan metode reduce() yang merupakan salah satu Array Method yang disediakan oleh JavaScript untuk looping dan agregasi data. Metode reduce() dapat "me-return data array baru" atau dalam kasus ini, membangun objek baru dari hasil iterasi.
// • students.reduce(...) akan mengulang setiap objek student dalam array students.
// • accumulator adalah objek yang akan mengakumulasi hasil (dalam hal ini, hitungan frekuensi jurusan). Ini diinisialisasi sebagai objek kosong {} pada argumen kedua dari reduce().
// • student.major digunakan untuk mengakses properti major dari setiap objek mahasiswa.
// • Logika accumulator[major] = (accumulator[major] || 0) + 1; sama seperti sebelumnya, yaitu memperbarui hitungan frekuensi jurusan di dalam objek accumulator.
// • return accumulator; sangat penting karena ini mengembalikan objek accumulator yang sudah diperbarui untuk digunakan pada iterasi selanjutnya dari reduce().
// Ini adalah contoh yang lebih fungsional dan canggih untuk mencapai tujuan yang sama dengan menggunakan for...of loop, dan sangat relevan dengan materi Loop method terutama reduce() yang dijelaskan dalam sumber


Menghitung Frekuensi Karakter dalam String Menggunakan reduce()
Soal: Gunakan metode reduce() untuk menghitung frekuensi setiap karakter dalam string "programming". Hasilnya harus disimpan dalam sebuah objek.
Jawaban:
const str = "programming";

// Langkah 1: Ubah string menjadi array karakter. String methods (bukan dari sumber, ini pengetahuan umum JS)
// Langkah 2: Gunakan .reduce() pada array karakter untuk menghitung frekuensi.
const charFrequency = str.split('').reduce((accumulator, char) => { // .reduce() adalah Loop method [1]
    // 'accumulator' adalah objek yang akan menyimpan hasil akhir
    // 'char' adalah karakter yang sedang diiterasi saat ini
    accumulator[char] = (accumulator[char] || 0) + 1; // Logika penghitungan frekuensi
    return accumulator; // Mengembalikan objek 'accumulator' yang telah diperbarui untuk iterasi selanjutnya
}, {}); // Objek kosong {} sebagai nilai awal (initial value) untuk 'accumulator'

console.log(charFrequency);
// // Output yang diharapkan: { p: 1, r: 2, o: 1, g: 2, a: 1, m: 2, i: 1, n: 1 }
// Penjelasan: Pada contoh ini, kita ingin menghitung frekuensi karakter dari sebuah string. Karena reduce() adalah Array Method, kita perlu mengubah string str menjadi array karakter terlebih dahulu menggunakan str.split('') (ini adalah built-in method untuk string, bukan dari sumber, tetapi umum digunakan untuk memecah string menjadi array karakter).
// Setelah menjadi array, kita dapat memanggil reduce() pada array tersebut.
// • reduce() menerima dua argumen: sebuah fungsi callback dan nilai awal (initial value) untuk accumulator.
// • Fungsi callback menerima accumulator (objek yang kita bangun) dan char (elemen saat ini, yaitu karakter).
// • Di setiap iterasi, kita memeriksa apakah char sudah ada di accumulator. Jika sudah, nilainya diincrement; jika belum, diinisialisasi ke 1.
// • Penting untuk mengembalikan accumulator dari fungsi callback agar nilainya diperbarui untuk iterasi berikutnya.
// • Nilai {} (objek kosong) diberikan sebagai nilai awal untuk accumulator, memastikan kita memulai dengan objek kosong untuk menampung frekuensi.
// Pendekatan ini sangat ringkas dan fungsional untuk tugas agregasi seperti penghitungan frekuensi.

// --------------------------------------------------------------------------------
// Soal 2: Menghitung Frekuensi Angka dalam Array Menggunakan reduce()
// Soal: Gunakan metode reduce() untuk menghitung frekuensi kemunculan setiap angka dalam array const scores =;.
// Jawaban:
const scores = [4, 4, 4, 5, 5];

const scoreCounts = scores.reduce((accumulator, score) => { // .reduce() adalah Loop method [1]
    accumulator[score] = (accumulator[score] || 0) + 1;
    return accumulator;
}, {});

console.log(scoreCounts);
// Output yang diharapkan: { '10': 3, '20': 2, '30': 1, '40': 1 }
// Penjelasan: Ini adalah contoh langsung penggunaan reduce() pada sebuah array angka. Sama seperti sebelumnya, reduce() mengiterasi setiap score dalam array scores. accumulator (objek scoreCounts) diperbarui di setiap iterasi, menyimpan hitungan frekuensi setiap angka. Nilai awal accumulator adalah objek kosong {}. Ini menunjukkan fleksibilitas reduce() untuk mengagregasi berbagai jenis data menjadi sebuah objek ringkasan.

--------------------------------------------------------------------------------
// Soal 3: Menghitung Frekuensi Properti Objek dalam Array of Object Menggunakan reduce()
// Soal: Diberikan array of object const products = [{ name: "Laptop", category: "Electronics" }, { name: "Mouse", category: "Electronics" }, { name: "Keyboard", category: "Accessories" }, { name: "Monitor", category: "Electronics" }, { name: "Headphones", category: "Accessories" }];. Gunakan metode reduce() untuk menghitung frekuensi setiap category (kategori) yang muncul dalam daftar produk ini.
// Jawaban:
const products = [
    { name: "Laptop", category: "Electronics" },
    { name: "Mouse", category: "Electronics" },
    { name: "Keyboard", category: "Accessories" },
    { name: "Monitor", category: "Electronics" },
    { name: "Headphones", category: "Accessories" }
];

const categoryFrequency = products.reduce((accumulator, product) => { // .reduce() adalah Loop method [1]
    const category = product.category; // Mengakses nilai properti 'category' dari setiap objek produk
    accumulator[category] = (accumulator[category] || 0) + 1;
    return accumulator;
}, {});

console.log(categoryFrequency);
/* Output yang diharapkan:
{
  'Electronics': 3,
  'Accessories': 2
}
*/
// Penjelasan: Soal ini menunjukkan bagaimana reduce() dapat digunakan pada array of object. Kita ingin menghitung frekuensi dari nilai properti tertentu (category) di dalam setiap objek.
// • reduce() akan mengulang setiap product (objek) dalam array products.
// • Di dalam fungsi callback, kita mengakses product.category untuk mendapatkan nilai kategori.
// • Nilai kategori ini kemudian digunakan sebagai kunci untuk accumulator (objek categoryFrequency), dan hitungannya diperbarui.
// • Metode reduce() ini sangat efisien untuk mengubah sebuah array menjadi satu objek agregasi data, seperti yang dijelaskan dalam sumber bahwa reduce() dapat me-return data array baru atau nilai tunggal dari hasil iterasi