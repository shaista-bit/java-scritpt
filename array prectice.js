
// Q1.............. For a given array with marks of students -> [85, 97, 44, 37, 76, 60]
// Find the average marks of the entire class.

// let num = [85, 97, 44, 37, 76, 60];
// let sum = 0;
// let avg = num.reduce((item) => {
//   sum += item;
//     return sum/num.length
// }
// )
// console.log(avg.toFixed(2));//26.25


// Q2.............. For a given array with prices of 5 items -> [250, 645, 300, 900, 50]
// All items have an offer of 10% OFF on them. Change the array to store final price after
// applying offer.

// let array = [250, 645, 300, 900, 50];
// ////  my code
// let newArr = array.map((elem) => {
//      elem -= (elem / 10);  //elem khud ek variable ha,...values change ho kr ise main store ho jay ge
// return elem
// })
// ////  shardah code
// // for (let i = 0; i < array.length; i++) {
// //     let  offer = array[i] / 10;
// //    array[i]-= offer //array[i] khud ek variable ha,...values change ho kr ise main store ho jay ge
// // }
// console.log(newArr);



//Q3..............Get the full name for each person:

//First way

// const persons = [
//   {firstname : "Malcom", lastname: "Reynolds"},
//   {firstname : "Kaylee", lastname: "Frye"},
//   {firstname : "Jayne", lastname: "Cobb"}
// ];
// let x= []
// for (const key in persons) {
// console.log(persons[key].firstname,persons[key].lastname);
// }


//Second way

// let x = persons.map( (item) => {
//   return [item.firstname,item.lastname].join(" "); //full name alg alg [] main aaen gy ,..in ko 1 array main lany k leyy .join(" ") use keya
// })
// console.log(x);//[ 'Malcom Reynolds', 'Kaylee Frye', 'Jayne Cobb' ]



//Q4..............calculate square root


// const number = [4, 9, 16, 25];
// const Arr = number.map(Math.sqrt)//square root calculator inmath obj
// console.log(Arr);//[ 2, 3, 4, 5 ]


//Q5..............Multiply all the values in an array with 10:

// const numbers = [65, 44, 12, 4];
// const newArr = numbers.map(myFunction)

// function myFunction(num) {
//   return num * 10;
// }
// console.log(newArr);


//Q5..............Qs. Create an array to store companies -> “Bloomberg”, “Microsoft”, “Uber”, “Google”, “IBM”, “Netflix”
// a. Remove the first company from the array
// b. Remove Uber & Add Ola in its place
// c. Add Amazon at the end

// let array = ['Bloomberg', 'Microsoft', 'Uber', 'Google', 'IBM' ];
// array.shift()
// array.splice(1,1,'Ola')
// array.push('Amazon')
// console.log(array);



//.........................codewith harry prectice Questions.......................

// Q1...
// let arr = [1,2,3,4,5,6,7,8,9]
// arr.push(Number.parseInt(prompt('Enter the Number')));//...trying one line of code
// // instead
// /*let user =prompt('Enter the Number');
// user = Number.parseInt(user)//prompt main jo bhe num lekha jay ga vo ek string return krta ha....is ko num main convert krny ka treka Number.parseInt(num) ha
// arr.push(user)*/
// console.log(arr);

// Q2...
// let arr = [1,2,3,4,5,6,7,8,9]
// let num = prompt('Enter the number')
// while (num!=0) {   
//     num =Number.parseInt(prompt('Enter the number again '))
// }
// arr.push(num);
// console.log(arr);

// // Q3...
// let arr = [100, 2,10, 53, 4, 5, 6, 7, 8, 9];

// let fil = arr.filter( (num) => {
//       return num%10 == 0
// }
// )
// console.log(fil);

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const evenNumbers = numbers.filter(function(number) {
//   return number % 2 === 0;
// });

// console.log(evenNumbers);
// // Output: [2, 4, 6, 8, 10]


// Q4...
// let arr = [2,4,9,3];
// arr.sort()
// let sqrt =  arr.map(element => {
// return  element*element //sQuare of elem
// //   return  Math.sqrt(element);//sQuare root(azafe-aQl)  
// });
// console.log(sqrt);


// Q5...factorial of num 

// ... First way
// let a = [];
// function factorial(elem) {
//     for (var i = 1; i <= elem; i++) {
//    a.push(i);
// }
// }
//  factorial(prompt('Enter the number & to get the factorial'))
// console.log(a);//[1, 2, 3, 4, 5]
// let b = a.reduce((c,d)=>  c*d)
// console.log(b);


// //  Use the reduce() to factorial of all numbers in the array. (calculate product) 

// let arr = [1, 2, 3, 4, 5];
// let x = arr.reduce(
//     (val1, val2) => {
//         return val1 * val2 ;
//     });
// console.log(x);

// larger num will generated
// reduce pehle do values 1, 2 ko aaps main divide kry ga jo ans aay ga yane k 3 usko 3rd sy divide kry ga or jo answer aay ga usko 4rth val k sth divide kry ga and so onnnnn
// EX:
// val1, val2 is 1,2 phr ye result(2)*3 ho jay ge phr result*4 ho jayy ge and so on
// 1*2 =2
// 2*3 =6
// 6*4 =24
// 24*5 =120
// let arr = [1, 2, 3, 4, 5];
// let x = arr.reduce(
//     (val1, val2) => {
//         return val1 * val2 
//     });
// console.log(x);
// let x= 5;
function factorial(num) {
    let a = Array.from(Array(1 + num).keys())//new array bnana ha to Array.from use kre
    // num is 5 too (1 + num).....it means 1 sy start ho kr num tk bnana ha array
    // ab ye array 1-6 tk bnany ka btaya ha only 
    // to array ko vajud dyny k leyy .keys() method ko use kren gy to one by one keys aa jaen ge  console.log(a) main
    console.log(a);
  

}
factorial(5)
// is k bad reduce use kren

