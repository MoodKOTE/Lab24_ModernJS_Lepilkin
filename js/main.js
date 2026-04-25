// console.log("\n=== Деструктуризация массивов ===");
// const colors = ["red", "green", "blue"];

// const color1 = colors[0];
// const color2 = colors[1]
// console.log(color1, color2);

// const [firstColor, secondColor, thirdColor] = colors;
// console.log(firstColor, secondColor, thirdColor);

// const [primary, , tertiary] = colors;
// console.log(primary, tertiary);

// const [c1, c2, c3, c4 = "yellow"] = colors;
// console.log(c4);

// console.log("Деструктуризация объектов");
// const user = {
//     name: "Алиса",
//     age: 25,
//     city: "Москва",
// };
// const userName = user.name;
// const userAge = user.age;
// console.log(userName, userAge);

// const { name, age, city } = user;
// console.log(name, age, city);

// const {name: fullName, age: years } = user;
// console.log(fullName, years);

// const {name: personName, country = "Россия"} = user;
// console.log(personName, country);

// console.log("Деструктуризация в параметрах");
// function printUserOld(user) {
//   console.log(`Имя: ${user.name}`);
//   console.log(`Возраст: ${user.age}`);
//   console.log(`Город: ${user.city}`);
// }

// function printUser({name, age, city}){
//     console.log(`Имя: ${name}`);
//     console.log(`Возраст: ${age}`);
//     console.log(`Город: ${city}`);
// }
// printUserOld(user);
// console.log();
// printUser(user);

// const product = {
//     name: "banana",
//     price: 50,
//     category: "fruits",
//     inStock: true,
// };
// function printProduct({name, price, category, inStock}){
//     console.log(`Название продукта: ${name}`);
//     console.log(`Цена: ${price}`);
//     console.log(`Категория: ${category}`);
//     console.log(`В наличии: ${inStock}`);
// }
// printProduct(product);

// console.log("Spread для массивов");
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6]

// const combined = [...arr1, ...arr2];
// console.log("Объединённый массив:", combined);

// const copy = [...arr1];
// console.log("Копия массива:", copy);

// const extented = [0, ...arr1, 7 , 8];
// console.log("Расширенный массив:", extented);

// console.log("Spread для объектов");
// const person = { 
//     name: "Ivan",
//     age: 30,
// };

// const address = {
//     city: "Санкт-Петербург",
//     street: "Невский проспект",
// };

// const fullInfo = {...person, ...address};
// console.log("Полная информация:", fullInfo);

// const personCopy = { ...person };
// console.log("Копия объектов:", personCopy);

// const updated = {...person, age: 31, occupation: "Developer"};
// console.log("Обновленный объект:", updated);

// console.log("Rest оператор");
// function sum(...numbers){
//     return numbers.reduce((total, num) => total + num, 0);
// }
// console.log("Сумма 1,2,3:", sum(1,2,3));
// console.log("Сумма 1,2,3,4,5:", sum(1, 2, 3, 4, 5));

// const numbers = [10, 20, 30, 40, 50];
// const [first, second, ...rest] = numbers;
// console.log("Первое число:", first);
// console.log("Второе число:", second);
// console.log("Остальные числа:", rest);

// const a = [1,2,3,4,5];
// const b = [6,7,8,9,];
// const c = [...a, ...b];
// function findMax(...numbers){
//     return Math.max(...numbers);
// }
// const obj1 = {
//     type: "def",
//     rare: "common"
// } ;
// const obj2 = {
//     pattern: 0.1
// };
// const obj3 = {...obj1, ...obj2};

// import {greet, add, PI} from "./utils.js";

// console.log("Modules");
// console.log(greet("Alexey"));
// console.log("5 + 3 =", add(5,3));
// console.log("PI:", PI);

// import { multiply as умножить } from "./utils.js";
// console.log("4 * 7 =", умножить(4, 7));

// import * as Utils from "./utils.js";
// console.log(Utils.greet("Maria"));
// console.log("Multiply:", Utils.multiply(3,9));


import * as Math from "./math.js";
console.log(Math.E);
console.log(Math.square(2));
console.log(Math.cube(3));