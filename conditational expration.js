//if
//if.......else
//if.......else if......else
//ternery operator
// switch case.........

// Key Differences Summary between for Loop	while Loop
// ..................Feature for Loop	
// Structure	Compact; control flow logic in one line	Spread out;
// Use Case	Known number of iterations (e.g., array index)	
// Control	Initialization, condition, and increment built-in	
// Risk	Lower risk of infinite loops if structured correctly	

// ..................Feature while Loop
//  logic can be across multiple lines
// Unknown number of iterations (e.g., user input)
// Only condition is built-in; others are manual
// Higher risk of infinite loops if iteration is forgotten





// let age = 77;
// if (age > 15 && age < 40) {
//   console.log('Valid age');
// } else if (age > 10 && age < 15) {
//   console.log('but you are a kid');
// } else {
//   console.log('Invalid age');
// a = 3;
// b = 22;

// let c = a > b ? (a - b) : (a - b);
// console.log(c);


// let hours = (new Date().getDay());
// let x = (hours < 9) ? 'Good morning' : 'Good day';
// console.log(x);
  
// let hours = (new Date().getDay());
// hours = 
// console.log(hours);

// const d = (new Date().getHours());
// let g = (new Date().getMinutes())
// console.log(d+':'+g);


// let time = (new Date().getHours())
// if (time < 10) {
//   greeting = "Good morning";
// } else if (time < 20) {
//   greeting = "Good day";
// } else {
//   greeting = "Good evening";
// }
// console.log(greeting);


/*
<h2>JavaScript if .. else</h2>

<p>A time-based greeting:</p>

<p id="demo"></p>

<script>
const time = new Date().getHours();
let greeting;
if (time < 10) {
  greeting = "Good morning";
} else if (time < 20) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}
document.getElementById("demo").innerHTML = greeting;
</script>*/



// .......................Conditional statements :
// 1/ Check a number is even or odd :
// 2/ Find the largest between two numbers :
// 3/ simple switch code

//1

// let age = 20;
// if (age <= 10 || age >= 20) {
//   console.log('valid age');

// } else {
//   console.log('not valid age');
// }


// 2




// let Age = 20;
// if (Age >= 10 && Age <= 18) {
//   console.log('but you are a kid');

// } else if (Age >= 18 && Age <= 60) {
//   console.log('you can drive');

// } else {
//   console.log('invalid age');
// }


// let Number = 34;
// if (Number / 2) {
//   console.log('num is divisible with 2');

// } else if (Number / 3) {
//   console.log('num is divisible with 3');
// } else {
//   console.log('invalid num');
// }


// let Num = 30;
// if (Num % 2 == 0 && Num % 3 == 0) {
//   console.log('Num is divisible with 2 & 3');

// } else {
//   console.log(' Num in not divisible with 2 & 3');
// }


// Write a program that determines whether a given number is positive or negative.

// let myNum = prompt('what is your age');

// if (myNum>0) {
//   console.log("number is positive",myNum);
// } else {
//   console.log("number is negative",myNum);
// }



// Write a program that checks if a number is even or odd.

// let num = 44;
//  if (num%2==0) {
//   console.log('number is even ');
// } else {
//    console.log('number is odd ');
//  }


// Write a program to determine the greater of two numbers.

// let num1 = 33;
// let num2 = 39;
// if (num1>num2) {
//   console.log('num1 is grater than num2');
// } else {
//   console.log('num2 is grater than num1');
// }


//  Write a program that assigns a letter grade based on a numerical grade.

// let num = prompt("enter yor marks here");
// if (num < 80 && num > 100) {
//   console.log('grade A');
// } else if (num < 60 && num > 80) {
//  console.log('grade C');
// } else if (num < 40 && num > 60) {
//  console.log('grade D');
// } else if (num < 30 && num > 40) {
//  console.log('grade E');
// } else {
//  console.log('Fail');
// }


// Write a program that determines if a year is a leap year.

// let year = 2026;
// if (year%4==0) {
//   console.log(year +' is leap year');
// } else {
//   console.log(year +' is not leap year');
// }


// // Write a program that calculates a 'purchase amount' based on the discount.


// let price = 700;
// let discountPercentage = 10;
//   let descountedprice= price - (price * discountPercentage / 100)
//   console.log(descountedprice);


// //  Write a program that calculates a 'discount' based on the purchase amount.
// let orignalPrice = 1500;
// let listPrice = 1000;
// let discount = ((orignalPrice-listPrice)/orignalPrice)*100;
//  console.log(`${discount} %` );



//Write a program that greets the user based on the time of day. Display good morning, good afternnon or good evening based on the time of day when you run the code.

// let currentTime = new Date();
// let currentHour = currentTime.getHours();
// let greeting;

// if (currentHour < 12) {
//   greeting = "Good morning!";
// } else if (currentHour < 18) {
//   greeting = "Good afternoon!";
// } else {
//   greeting = "Good evening!";
// }
// console.log(greeting);




// Write a program that calculates the Body Mass Index (BMI) and categorizes it. The formula for BMI is: weight / (height * height).


// let weight = 62; // in kilograms
// let height = 1.61544; // in meters
// let bmi = weight / (height * height);
// let category;

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 24.9) {
//   category = "Normal weight";
// } else if (bmi < 29.9) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }
// console.log("BMI: " + bmi.toFixed(2)); // .toFixed(2) method limits the number of decimals to 2
// console.log("Category: " + category);


// let Number = 7;
// let guessNum = prompt('Guess the number');
// guessNum = parseInt(guessNum);
// if (guessNum===Number) {
//   console.log('Congradulation you guess the number ' + Number);
// }else if (guessNum!==Number) {
//   console.log('Try the heigher number');
// }
// else {
//   console.log('Try a lower number');
// } 

//Get user to input a number using prompt(“Enter a number:”). Check if the number is
// a multiple of 5 or not.

// let num = prompt('enter your num')
// let multipleNum;
// if (num % 5 ==0) {
//   multipleNum = 'the number is a multiple of 5'
// } else {
//     multipleNum = 'the number is not a multiple of 5'
// }
// console.log(multipleNum);



