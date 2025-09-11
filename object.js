// Kamu diminta untuk mengikuti instruksi dibawah dengan seksama:

// ubah field name pada variable person menjadi namamu sendiri
// ubah field favDrinks yang berisi "temulawak" menjadi "tap water"
// ubah field greeting menjadi sebuah fungsi, dengan spesifikasi
// memiliki 1 parameter
// name [String] => nama seseorang yang akan disapa
// return value [String] => akan mengembalikan sebuah String dengan format "Hello, $NAME"
// const person = {
//   name: "person A",
//   age: 100,
//   favDrinks: [
//     "coffee",
//     "jamu temulawak",
//     "tea"
//   ],
//   greeting: function(name) {
//     return `Hello, ${name}`;
//   }
// }

// /// EDIT HERE
// person.name = "JJ";
// person.favDrinks.splice(1, 1, "tap water"); 

// /// STOP

// console.log(person.name);
// console.log(person.age);
// console.log(person.favDrinks);
// console.log(person.greeting("John Watson"));

// Soal - 02
// Kamu diminta untuk membuat sebuah fungsi yang akan mengembalikan sebuah nilai berdasarkan struktur Object, fungsi tersebut memiliki spesifikasi sebagai berikut:

// 2 Parameter
// obj Object => object yang akan kita ambil value-nya
// path String => letak dari nilai yang ingin kita ambil
// return value
// apabila kita tidak dapat menemukan field yang dituju, maka kita akan mengembalikan null
// apabila kita menemukan menemukan field yang dituju maka kita akan mengembalikan value dari field tersebut
// function getObjectValue(obj, path) {
//   const keys = path.split("."); // pisahkan path jadi array
//   let current = obj;

//   for (let key of keys) {
//     if (current[key] === undefined) {
//       return null; // kalau field ga ada
//     }
//     current = current[key]; // jalan lebih dalam
//   }

//   return current; // kalau ketemu semua
// }

// const milkBasedCoffee = {
//   name: "latte",
//   ingredients: {
//     espresso: {
//       origin: "lampung",
//       roastProfile: "medium to dark",
//       ratio: 1
//     },
//     milk: {
//       brand: "susu murni",
//       isVegan: false,
//       ratio: 5
//     }
//   },
// }

// const espresso = getObjectValue(milkBasedCoffee, "ingredients.espresso.origin");
// const coffeeBrand = getObjectValue(milkBasedCoffee, "ingredients.espresso.brand");
// const isMilkVegan = getObjectValue(milkBasedCoffee, "ingredients.milk.isVegan");

// console.log(espresso);     // "lampung"
// console.log(coffeeBrand);  // null
// console.log(isMilkVegan);  // false
