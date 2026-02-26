// //...........3 ways of printing of string

// let str = 'hayya'//first way of printing of string
// let str1 = "sana"//2nd way of printing of string
// console.log(str.length);//5...starts form 0
// console.log(str[4]);//4 index num py jo character aata ha(a)

// // .........template literal

// let x = `${str} and ${str1} are fri'ends of "Faria"`//3rd way of printing of string
// console.log(x);

// //..........escape seQuence characters

// //'angla E" Youe' 
// let y = 'angla E" Youe'// print ho jayy ga as it is but ('angla E' Youe')err dy ga
// // kun k single Qutes main singel Qute dd nhe ho skta
// y = 'angla E\'Youe'// E'Youe
// console.log(y);
// z = 'angla E\"Youe'// E"Youe
// console.log(z);
// a = 'angla E\nYoue'// shift to 'newline'
// console.log(a);
// b = 'angla E\tYoue'
// console.log(b);
// c = 'angla E\rYoue'
// console.log(c);


// //..........................String Methods & Properties

let x = 'Harry bhai      '//spaces will also count
console.log(x);
console.log(x.length);
console.log(x[4]);
console.log(x.toUpperCase());
console.log(x.toLowerCase());
console.log(x.slice(2));//index 2 sy ly kr end tk sate print ho ge
console.log(x.slice(2,4));//index 2 sy ly kr 4 tk 'but' 4not will include
console.log(x.replace('bhai', 'BH','yes'));
console.log(x.trim());//remove extra speaces
let y = ' instructer';
console.log(x.concat(y,' yesss'));//we can concatinat with + operator but some time it is not recmended

to


