let cuaca = 'terang';
let tidakHujan = true;

// if (cuaca == 'mendung' && tidakHujan) {
//     console.log("Tidak Hujan")
// } else if (cuaca == 'mendung' && !tidakHujan) {
//     console.log("hujan")
// } else {
//     console.log("Cuaca terang")
// }
// switch (cuaca) {
//     case "mendung":
//         console.log("mendung")
//         break;
//     case "mendung":
//         console.log("hujan")
//         break;
//     default:
//         console.log('cuaca terang')
//         break;
// }


// let nilai = 55;
// let lulus = true;

// if (nilai >= 90) {
//     console.log("A")
// } else if (nilai <= 75) {
//     console.log("C")
// } else {
//     console.log("B")
// }

// for (let i = 10; i >= 0; i--) {
//   // console.log(i)
//   if (i % 2 == 0) {
//     console.log(i)
//   }
// }

// for (let i = 1; i <=5; i++) {
//   let text = ""
//   for (let j = 1; j <= i; j++) {
//     text = text + i
//   }
//   console.log(text)
// }

// let numbers = [3, 2, 4, 1, 5];
// let reversed = numbers.reverse(); // Balik tanpa ubah array asli
// let hasilTambah = reversed.map(numbers => numbers + 3);

// console.log("Array asli:", numbers);      // [3, 2, 4, 1, 5]
// console.log("Array dibalik:", reversed);  // [5, 1, 4, 2, 3]
// console.log("Ditambah 3:", hasilTambah);  // [8, 4, 7, 5, 6]
// function reverseArray(arr) {
//     let result = [];
//     for (let i = arr.length-1; i >= 0; i--) {
//         let element = arr[i];
//         let tambah = element + 3;

//         if (tambah > 0) {
//             result.push(tambah);
//         }

//     }
//     return result;
// }
// console.log(reverseArray(input))


// let BMI = 30;
// let obesity = true;

// if (BMI <= 18.5 && "obesity" ) {
//   console.log(Underweight)
// } else if(18.5 >= BMI <= 24.9 ) {
//   console.log("Normal")
// } else if (25 >= BMI >= 29.9) {
//   console.log("overweight")
// } else {
//   console.log("obesity")
// }
// let input = [1, 4, 6, 7]
// function reverseArr(arr){
//     for(let i = 3; i >= 0; i-- ){
//         const n = arr[i]
//         console.log(n * 2)
//     }

// }

// console.log(reverseArr(input))

// let numbers = [3, 2, 4, 1, 5];
// let reversed = numbers.reverse(); // Balik tanpa ubah array asli
// let hasilTambah = reversed.map(numbers => numbers + 3);

let input = [3, 2, 4, 1, 5]
function reversed(arr) {
    for (let i = 4; i >= 0; i--) {
        const a = arr[i]
        console.log(a + 3)
    }
}
console.log(reversed)