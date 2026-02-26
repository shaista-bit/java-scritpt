// // .......................function
// // .......................return key word 
// // .......................arrow function
// // .......................single line of code

// function sum(a,b,c=3) {
//     console.log(a+b+c);

// }
// sum(2,3)

// //................................return
// return key word returns only one value at a time 
// function sum(a,b,c=3) {
//   return(a+b+c);
// }
// console.log(sum(2,3,));


// let num = prompt('enter your num')

// function fun(num) {
//   if (num % 5 == 0) {
//     console.log('the number is a multiple of 5');
//   } else {
//     console.log('the number is not a multiple of 5'); 
//   }
//   return//return key word, returns a value after mathamatical operations
//   //but in console.log we returns a value as well as pass a string 
// }
// fun(num )


// //but if you want to write something in console with function invovcation....
// function sum(a,b,c=3) {
//    return(a+b+c);

// }
// let x = sum(2,3)
// console.log('the sum of 2 and 3 is ', x);


// //............arrow function
// let sx = (a, b, c = 3) => {
//     return(a + b + c);
// };
// console.log(sx(2,3));


// // write a program to find the  main of 5
// // 2, 4, 4, 5, 5:
// //  Sum the numbers: \(2+4+4+5+5=20\count of numbers)
// // Divide the sum by the count of numbers (which is 5) 
// // (20\5 = 4) The mean of this set of 5 numbers is 4. 

// let mean= (a,b,c,d)=>{
// return((a+b+c+d)/4);
// }
// console.log(mean(4,5,6,7));

// // ...............single line of code
////with out parameters(koe value nhe lyta na he value return krta ha)
let xx = () =>{ console.log('hello sir')};
xx ()

//koe value nhe lyta but value return krta ha
let hello = ()=>{
  console.log('hello hello');
return 'hi'
}
v = hello() // Note: return ke value ko print krva ny k leyy pehly v veriable main store krvana prta ha
console.log(v);


// let x = 'my name is ';
// b = (i) => {
//     i = ""
// };
// console.log(x, b = ('haya'));

// another consize way
//  let b = (i) => {
//     console.log('My name is '+i);
// };
// b('Hayya')

// let dd = (a, b) => {
//     console.log(a + b);
// }
// dd(2, 2)

// const addNumbers = (a, b) => {
//   return a + b; // Explicit return is required here
// };
// console.log(addNumbers(2, 3)); // Output: 5








// // ..............................prectice Questions.............................



// // Q1. Create a function using the “function” keyword that takes a String as an argument &
// // returns vowels in the string.

// //alhamdullah its totailly my code
// // let str = 'vowels in the string'

// function vowels(str) {
// for (const i of str) {
//     let vowels = 'a,e,i,o,u'
//     for (const ii of vowels) {
//         if (i == ii) {
//             console.log('vovel word  ' + ii);
//         }
//     }
// }
// }
// vowels('maha');
// console.log(123);
// vowels('vowels in the string')
// console.log('ttaeo');
// vowels('ttaeo')



// //Q2. Create a function using the “function” keyword that takes a String as an argument &
//// returns the 'number' of vowels in the string.
// // Q3. Create an arrow function to perform the same task.
////ans of both Questions

// let str = "apna college"
// let vovel = 0;
// let fun = (str) => {
//     for (const i of str) {
//     if (i == 'a' || i == 'e' || i == 'i' || i == 'o' || i == 'u') {
//         vovel++
//     }
// }
// console.log(vovel);
// }
// fun("argument")


// avarage of 2 nums
// let a = 150
// let b = 89

// function avarage(a,b,c=100) {
// let d = Math.round((a+b)/c);
// console.log(d);
// }
// avarage(100,33)


