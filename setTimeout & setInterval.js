
// // // .......................... setTimeout & setInterval........................

// // // ...............................setTimeout

// // // The setTimeout() method calls a function after a number of milliseconds.
// // // The setTimeout() is executed only once.
// // // Use the clearTimeout() method to prevent the function from starting.


// // let helo = alert('hello');//simple alert
// // console.log(helo);


// // setTimeout(function () {
// //     let helo = alert("hello,how'r you");// this alert will fire after 3 sec
// // }, 3000);//it will run after 3 sec after



// //// ................................setTimeout & clearTimeout


// // //EX:1
// // const myTimeout = setTimeout(myGreeting, 3000);

// // function myGreeting() {
// //     let helo = alert("Happy Birthday!")
// // }
// // clearTimeout(myTimeout)//  ab ye executed nhe ho ga('myTimeout')


// // //EX:2
// // let time = setTimeout(dayInfo,5000)

// // function dayInfo() {
// //     let day = alert("it's very hot day today");
// // };
// // clearTimeout(dayInfo);// 'dayInfo' called id in this method


// // //EX:3
// let box =setTimeout(
//      () => {
//         document.querySelector('.box').style.background = 'red'
//     },2000
// );

// // //EX:4

// let box =setTimeout(
//      () => {
//         document.querySelector('.box').style.background = 'dodgerblue'
//     },2000
// );



// // // ....................................setInterval & cleareInterval

// // // If you need repeated executions, use setInterval() 
// // // The setInterval() method calls a function at specified intervals (in milliseconds).
// // // The setInterval() method continues calling the function until clearInterval() is called, or the window is closed.

// // // EX:1
// // let greating = setInterval(Greet,2000);//calling the function "Greet"

// // function Greet() {
// //     let a = alert("Good morning.........how'r you");
// //     let ab = alert('Good evening');
// // }
// // clearInterval(greating);// greating called id in this method

// // // EX:2
// // let mysum = setInterval(sum,2000,1,2,3)
// // function sum(a,b,c) {
// //     console.log("yes it is working"+(a+b+c));  
// // }

// // ......................Math.random()..................

// function getRandomColor() {
//     let val1 = Math.ceil(0 + Math.random() * 255);
//     let val2 = Math.ceil(0 + Math.random() * 255);
//     let val3 = Math.ceil(0 + Math.random() * 255);
//     return `rgb(${val1}, ${val2}, ${val3})`
// }
// let aa = setInterval(() => {
//     document.querySelector("#container").style.background = getRandomColor();
// }, 1000);
// // //clearInterval(aa)
// console.log(aa)

let z= setInterval(() => {
    document.querySelector("#color").style.background = 'cyan'
}, 1000);
z= setInterval(() => {
    document.querySelector("#color").style.background = '#984ae5'
}, 2000);
 z= setInterval(() => {
    document.querySelector("#color").style.background = '#f33d3d'
}, 3000);
 z= setInterval(() => {
    document.querySelector("#color").style.background = '#2d15e5'
}, 4000);
