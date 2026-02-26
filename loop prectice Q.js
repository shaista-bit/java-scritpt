//........................ Let‘s Practice

// Qs1. ...........Print all even numbers from 0 to 100.

// for (let i = 0; i < 10; i++) {

// if (i % 2== 0) {
//     console.log(i); 
// // console.log('Eshaal & Zaid');
   
// }
// }

// for (let i = 0; i < 3; i++) {
//     console.log(i,'zain');  
// }



// Qs2....................... Create a game where you start with any random game number. Ask the user to keep
// guessing the game number until the user enters correct value.


//This logic is doen by me AlhamduliAllah but it is a depricated way
// let number = 33;
// let guessNum = prompt(' Guess the game number ')
// console.log(guessNum);

// for (i = 0; i < guessNum; i++) {
//       if (guessNum != number) {
//         guessNum = prompt(' Keep guessing, you entered thewrong number ')   
//       } 
//  };
// console.log('Congradulation, you win the game number');

// //new and consize way
// let guessNum= prompt('Guess the number')
// while (guessNum!=33) {
//   guessNum = prompt('Keep guessing the number, you entered the wrong number')
// };
// console.log('you are winner,the num is '+guessNum);




// //Qs3............sum first 10 numbers

// let i = 0;
// for (let index = 0; index <= 5; index++) {
//    i = i + index;
//    console.log(i);
// }
// console.log(i);//55


// //Qs4..........for of loop is used for iterate erray and string
// old way
// let friends = ["Sana", "Saba", "Roman", "Rabia", "Razi", "zahra"]
//   for (let index = 0; index < friends.length; index+1) {
//       console.log(index);
//   };

// now we use for of loop for errays
// for (const element of friends) {
//    console.log(element);
// }


// Qs4. ............FizzBuzz Challenge: Write a loop that iterates through numbers from 1 to 100. For multiples of 3, print "Fizz", for multiples of 5, print "Buzz", and for multiples of both 3 and 5, print "FizzBuzz". For all other numbers, simply print the number itself.
// (ex: The multiple of 3 means... all integers that are divisible by 3 without a remainder,such as 3, 6, 9, 12, 15, 18)


// for (let i = 0; i < 100; i++) {

//   if (i % 3 == 0 && i % 5 == 0) {   // Check if the number is divisible by both 3 and 5
//     console.log(i + ' FizzBuzz');

//   } else if (i % 3 == 0) {
//     console.log(i + ' Fizz');

//   } else if (i % 5 == 0) {
//     console.log(i + ' Buzz');

//   } else {
//     console.log(i + ' not a  multiple of 3 & 5');  // If none of the above conditions are met, print the number
//   }
// };




//Qs5. ............Reverse String: Write a loop that takes a string and prints it in reverse order. For example, if the input is "hello", the output should be "olleh".

// let str = 'loop over a string';
// let reversed = "";
// for (let i = str.length - 1; i >= 0; i--) {
//   reversed += str[i];
// }
// console.log(reversed);

//Qs6. ............write a progam to print marks of student in an object yousing for loop

// let obj = {
//   ayesha: 60,
//   hina: 40,
//   rubi: 80,
//   nimra: 90,
//   Eshaal: 100
// };

// //a depricated way
// // for (let i = 0; i < Object.keys(obj).length; i++) {//Object.keys('obj' name).length    is a method for obj keys
// //   console.log(Object.keys(obj)[i]);
// // }

// // with forin loop
// for (const key in obj) {
//   console.log(key, obj[key]);
// }



// Qs7. ............Student Grades Calculation
// Write a JavaScript program that computes the average marks of a student. Then, this average is used to determine the corresponding grade.

// This logic is doen by me AlhamduliAllah

// let object = {
//   math: 80,
//   urdu: 77,
//   science: 88,
//   Ishitha: 95,
//   english: 68
// };
// let x = 0;
// let persentage;
// for (const key in object) {

//   x += object[key];
//   persentage = x / 500 * 100;

// };

// // console.log(x);
// // console.log(persentage);

// let grade;
//  if (persentage <= 100) {
//     grade = 'grade is A';

//   } else if (persentage < 80 && persentage >= 70) {
//     grade = 'grade is B';

//   }  else if (persentage < 70 && persentage >= 60) {
//     grade = 'grade is C';

//   }else {
// grade ='Fail';
//   };
//   console.log(`Student: Marks ${x},
// persentage: ${persentage}, 
// grade : ${grade}`);




//calculator
let operaters;
let number1 = 2;
let number2 = 4;
let res;
if (operaters == '-') {
    console.log(res = number1 - number2);
    
} else if (operaters == '+') {
   console.log( res = number1 + number2);
   
} else if (operaters == '/') {
   console.log( res = number1 / number2);
   
} else if (operaters == '%') {
    console.log(res = number1 % number2);
    
} else if (operaters == '*') {
    console.log(res = number1 * number2);
    
} else {
    console.log(0);
}
console.log(res = number1 + number2);





// 8. Happy Numbers (First 5)
// 9. 3-Digit Armstrong Numbers
// 10. Pyramid Pattern with Nested Loop
//11. GCD of Two Numbers
// 12. Sum of Multiples of 3 and 5 under 1000
