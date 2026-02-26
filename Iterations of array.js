//.....................................some more methods................


//....................loop on array(Iterations)................

// ...arr.foreach()=>{}...is k aagy arrow function lekha jata ha
//...for...of loop
//...for...in loop ...index lyny k leyy
//...for...of loop ...values
// ...arr.from()...string ko array bnata ha
// ...arr.keys()....gives keys only
// ...arr.entries()....key and index

//..................................loop on array(iteration).........................

//..............................for loop...on array
// let array = [1,2,3,4,5,6,7];
// for (let i = 0; i <= array.length; i++) {
//     // console.log(array[i]);//same answer ha
//     console.log(i);   
// }

//...............................for...in... loop on an array

// let  array = ['tostring', 'concate', 'join','Resverse','sort','delete','push','Pop','shift', 'unshift','slice', 'suplice'];// 12 imp arr methods
// for (const element in array) {//index num 0-11
//     console.log(element);
// }


// //...............................for...of... loop on an array

// let  arr = ['tostring', 'concate', 'join','Resverse','sort','delete','push','Pop','shift', 'unshift','slice', 'suplice'];
// for (const element of arr) {//return elem one by one
//     console.log(element);  
// }

//...............................forEach... loop on an array

// // forEach loop is used when we have to do some work on every element one by one 

// let  arr1 = ['tostring', 'concate', 'join','Resverse','sort','delete','push','Pop','shift', 'unshift','slice', 'suplice'];
// arr1.forEach((element,index) => {//return elem one by one
//     console.log(element,index);  
//         // console.log(element[4]);//hr elem ka 4th index (agr cuch kam krvana ho to) 
// });


//...............................map()... loop on an array

////it return a new array
////it include (elem,index,array) in parameaters
// let arr1 = [1, 2, 3, 3, 4, 5, 5];
// let Newaray = [];
// for (let i = 0; i < arr1.length; i++) {// //old way
//      // console.log(arr1[i]);
//      Newaray.push(arr1[i]**2)    
// }

// let Newaray = arr1.map((elem) => {// new consize way
//      return elem**2
// })
// console.log(Newaray)
//...............................filter()... loop on an array

//it filter some elem from orignal array as a result in a new array
let num = [1, 2, 3, 4, 5, 5, 66, , 77, 33, 766, 3, 6]
num.sort()
let filterNum = num.filter((elem) => {

     if (elem <66) {
          console.log(elem);
     }
}
)

//...............................reduce()... loop on an array

// return single vaslue
// This is a really helpful and ‘fancy’ method.

// It executes a provided function on each element of the array, and reduce the value of the array to a single value. The provided function must take two parameters:

// 1. accumulator: it accumulates the returned value.(an accumulator is a variable used to store the running result during an iterative process)
// 2. currentValue: the element being processed in the array.

// let arr = [1, 2, 3, 3, 4, 5, 5];
// 
// let NewArr = arr.reduce((elem,sum) => {
// return sum = elem+sum
// }
// )
// console.log(NewArr);

//// larger num will generated
let arr = [1, 2, 3, 4, 5];
let x = arr.reduce(
    (val1, val2) => {
        return val1 > val2 ? val1 : val2;
    });
console.log(x);





// 13-.............array.from()

//kese bhe object ko array bnata ha

// let  str = 'Eshaal & Zaid'
// let Newstr = Array.from(str)
// //now it is an array ['E', 's', 'h', 'a','a', 'l','&','Z', 'a', 'i','d']
// console.log(Newstr);

// // Array.from() has an optional parameter which allows you to execute a function on each element of the new array:Ex as below

// const myNumbers = [1,2,3,4];
// const myArr = Array.from(myNumbers, (x) => {
//     let y= x * 2
//     console.log(y);//2 4 6 8
// });



//...............................more on itration methods...............................


//..................................Array.keys()

// The Array.keys() method returns an Array Iterator object with the keys of an array.

// Example
// Create an Array Iterator object, containing the keys of the array:

const fruits = ["Banana", "Orange", "Apple", "Mango"];
const keys = fruits.keys();

for (let x of keys) {
 console.log(x);
}


//..................................Array.entries()

// The entries() method returns an Array Iterator object with key/value pairs
// The entries() method does not change the original array.
// Create an Array Iterator, and then iterate over the key/value pairs:

// const fruits1 = ["Banana", "Orange", "Apple", "Mango"];
// const f = fruits1.entries();

// for (let x of f) {
//   console.log(x);
// // [0, "Banana"]
// // [1, "Orange"]
// // [2, "Apple"]
// // [3, "Mango"]
// };





// let arr = [12, 33, 44, 55, 7, 8, 9];

// let NewArr = arr.map((x,index,arr) => {
//      return   x - 1

// }
// )
// console.log(NewArr);

