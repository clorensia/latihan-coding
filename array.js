// // Kamu diminta untuk membuat sebuah fungsi reverse yang mana akan membalik sebuah array, fungsi reverse memiliki sepsifikasi sebagai berikut:

// // memiliki 1 parameter yaitu:
// // arr [Array] => array yang akan kita manipulasi nilainya
// // return value [Number] berupa sebuah array baru yang sudah terbalik

// const arr = [1, 2, 3, 4, 5]
// const arr2 =[8, 1, 5, 7]

// function reverse(newArr) {
//     return [...arr].reverse();
// }

// const newArr = reverse(arr);
// const newArr2 = reverse(arr2);

// console.log(arr, newArr);
// console.log(arr2, newArr2);

// const arr1 = [1, 3, 4, 1, 2, 8];
// const arr2 = [5, 6, 7, 8, 1, 3];

// function getAverage(arr) {
//   // 1. Hitung jumlah total pakai reduce
//   const sum = arr.reduce((total, num) => total + num, 0);

//   // 2. Cari rata-rata
//   const avg = sum / arr.length;

//   // 3. Hitung yang lebih besar dari rata-rata pakai filter
//   return arr.filter(num => num > avg).length;
// }

// console.log(getAverage(arr1)); // 2
// console.log(getAverage(arr2)); // 3

// const arr = [
//   [10],
//   [9, 7, 1],
//   [2, 8],
// ];

// function searchInArray(arr, num) {
//   // 1. Flatten array multi dimensi -> jadi 1 dimensi
//   const flatArr = arr.flat();

//   // 2. Cari index
//   const index = flatArr.indexOf(num);

//   // 3. Kalau ketemu balikin index, kalau nggak ketemu balikin null
//   return index === -1 ? null : index;
// }

// console.log(searchInArray(arr, 3)); // null (3 tidak ada)
// console.log(searchInArray(arr, 2)); // 4
// console.log(searchInArray(arr, 4)); // null
// console.log(searchInArray(arr, 8)); // 5
