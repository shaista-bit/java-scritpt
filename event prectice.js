
// let div = document.getElementById('container')
// div.onclick = ()=>{
//     console.log('box was clicked');   
// }
// // console.log(div);
// const box = document.getElementById("box");

// // Let box listen for mouseover
// box.addEventListener("mouseover", function () {
//   box.innerHTML = "Mouse is over me!";
// });

// // Let box listen for mouseout
// box.addEventListener("mouseout", function () {
//   box.innerHTML = "Mouse is out!";
// });

        let button = document.querySelector('button')
        button.addEventListener('click',()=>{
        let divs = document.querySelectorAll('.box')
        for (let div of divs) {
            div.style.background = 'cyan';
            div.style.color = 'red';
        }
        })
        console.log(button);

// attatching multiple handlers
let myBtn = document.getElementById('myBtn')
myBtn.addEventListener('click',function myFunc() {console.log('hi 1'); })
myBtn.addEventListener('click',function myFunc() {console.log('hi 2'); })
myBtn.addEventListener('click',function myFunc() {console.log('hi 3'); })
//// myBtn.addEventListener('click',function myFunc() {console.log('hi 4'); })
//removing a handeler
let remove4 = myBtn.removeEventListener('click',function myFunc() {console.log('hi 4'); })


// Q1. Create a toggle button that changes the screen to dark-mode when clicked & light-mode
// when clicked again.

