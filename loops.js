// // ..............for loop

// // for (initialExpression; condition; updateExpression) {
//     // for loop body
// // }

// let element;
// for (let i = 0; i < 6; i++) {// i is itrater
//     element = element + i;
//     console.log('My code');
// };

// // program to display the sum of natural numbers

// let sumN = 0;
// const n = 100

// // loop from i = 1 to i = n
// // in each iteration, i is increased by 1
// for (let i = 1; i <= n; i++) {
//     sumN += i;  // sum = sum + i
// }

// console.log(`sum: ${sumN}`);

// // Output: sum: 5050



// // sum of 5
// let sum = 0;
// for (let x = 0; x < 5; x++) {
//     sum = sum + x;
//     console.log('value of sum is', sum);//agr loop k andr print krvaen gy to sare values one by one print ho kr milen ge or last vale final ho ge
// }
// console.log('value of sum is', sum);//agr loop sy bahr print krvaen gy to final value mil jay ge


// //itrating an erray with a for loop
// let array = 'I am muslim';

// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     console.log(element);
// };


//for loop to itrate an erray
// const fruits = ["apple", "banana", "cherry"];

// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }


//// outer loop 
// for (let i = 0; i < 3; i++) {
// console.log(i);

//     // inner loop
//     for (let j = 0; j < 2; j++) {
//         console.log(` j = ${j}`);
//     }};

// //..............for of loop
// //for of loop is used for iterate erray and string

// let arr = [123, 345, 556, 6667];
// for (const item of arr) {//item is iterater here ,...one by one arr k characters is main aaty jaengy
//     console.log(item);
// };

// let str = 'apnaCollege'
// let length = 0;
// for (const element of str) {
//     console.log(element);
//     length++;// to count,... kitny words han(length)
// }
// console.log(length);



// //..............for in loop
// //for in loop is used for objects

// let object = {
//     name: 'eshaal',
//     class: 'prep',
//     roll: 1,
//     school: 'dr e arm'
// }

// for (const key in object) {
//     const element = object[key];
//     console.log(`${key}   ${element}`);
// };


// let obj2 = {
//     one: 1,
//     two: 2,
//     three: 3,
//     four: 4,
//     five: 5
// };
// for (const key in obj2) {
// console.log( `'key' ${key} , 'value' ${obj2[key]}`);//this is the way how to print the 'key' of obj and 'value' of obj 
// };


// //..............while loop
// let i = 10
// let x = 0;
// while (x <= i) {
//     console.log(x);
//     x++
// }//while loop main ';'nhe lgaty


// //..............do while loop
// //1 time zrur chly ga loop

// let y = 10;
// do {
//     console.log(y);
//     y++;

// } while (y < 5);//   do while loop main ';'zrur lgaty han, lazmi ha