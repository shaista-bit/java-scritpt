// // Events, Event Bubbling, setInterval & setTimeout


// //........................ .................Event handling in j.s


// // This way can handle only one work at a time

// // //Ex:1
// let btn = document.getElementById('btn');//first we will access the node
// // now we will apply the event and a arrow function on it(any type of function can be used)
// btn.onclick = () => {
//     console.log(alert('button was clicked'));
//     console.log('button was clicked');
// };

// // //Ex:2
// let btn2 = document.getElementById('btn2');
// btn2.ondblclick = () => {
//     let a = btn2.style.color = 'red'
//     console.log(a);
// }

// //........................................event object

// //when an event occur, browser store some info or data about this event into an object.(object tells: how many time you clicked,  & on which position you clicked, etc.) it can be passed as an argument(variable) in the function(the event handler)

// let mydiv = document.querySelector('#mydiv');
// mydiv.onmouseover = (e) => {// here e is an obj but treating as avariable
//     console.log(e);

//     //.......Object(event) properties......
//     console.log(e.type);//type of event (mouseover)
//     console.log(e.target);//elem that "handled" the event (mydive )
//     console.log(e.clientX, variable.clientY);//it will give you the position of curser that where the curser clicked  (it is used for gaming and seating the position)
// }



// //........................another way of Event handling in j.s
// //.......................addEventListener...................


// let mybtn = document.getElementById('btn');
// mybtn.addEventListener('click', () => {
//     mybtn.innerHTML = "<b>Yayy..... you were clicked</b>"//text of btn will change after a click
//     mybtn.style.background = 'red';//kground color of text will also change
//     mybtn.style.color = 'blue';//kground color of text will also change
//     console.log('yayy.....i was clicked');//print in concole window
// });


////Ex:2


// mybtn.addEventListener('click', () => {
//     mybtn.style.color = 'blue';
// });

// mybtn.addEventListener('click', () => {
//    mybtn.innerHTML = "<b>Yayy..... you were clicked</b>"
//    console.log('i was clicked');
// });

// mybtn.addEventListener('click', () => {
//     alert('i was clicked');
// });


//..........................removeEventListene....................

//-1
// attatching multiple handlers
let myBtn = document.getElementById('myBtn')
myBtn.addEventListener('click',function myFunc() {console.log('hi 1'); })
myBtn.addEventListener('click',function myFunc() {console.log('hi 2'); })
myBtn.addEventListener('click',function myFunc() {console.log('hi 3'); })
//// myBtn.addEventListener('click',function myFunc() {console.log('hi 4'); })
//removing a handeler
let remove4 = myBtn.removeEventListener('click',function myFunc() {console.log('hi 4'); })

//-2
let mybtn = document.getElementById('btn2');
mybtn.addEventListener('click', () => {
    mybtn.style.background = 'red';
        mybtn.innerHTML = "<b>i am a button....click me</b>"
        console.log('handler 1');   
});
mybtn.addEventListener('click', () => {
mybtn.style.color = "blue"
        console.log('handler 2');   
});
mybtn.addEventListener('click', () => {
        console.log('handler 3');   
});
mybtn.addEventListener('click', () => { 
       console.log('handler 4');   
});////we should not write the "handler 4 " like that, if we want to remove it later on

//if we want to remove the last eventlistener,
//store it first into a variable
//NOTE:jis handler ko bad main hum remove krna chahty han usko simple nhe lekhen gy blky is trha variable main store krvaen gy ,   or is variable ko bad main addEventListener k 2end parameter k tor pr pass krvaen gy(ab chahen to add kr k remove  bhe k skty han) 

let handler4 = () => {
        console.log('handler 4');   
};

mybtn.addEventListener('click', handler4);//add ho gya

// //now remove it
mybtn.removeEventListener('click', handler4);//remove ho gya



////........................event bubbling.........................

////when we run an event listener on an elem(child div), its parent's event listeners  also will fire, outomatically it is called event bubbling. 
//// (because when we click on a child, we also clicked on its parent and its parents of parent outomatically, because the child (div is inside of its parents div))
// //If we want to stop bubbling (only 1 event listener should fire at a time, than we have to use e.stop Propagation() method )

//// EX:

 let a = document.querySelector(".child").addEventListener("click", (e) => {
            e.stopPropagation()
            alert("Child Was clicked")
        })

        let b = document.querySelector(".childContainer").addEventListener("click", (e) => {
            e.stopPropagation()
            alert("childContainer Was clicked")
        })

        let c = document.querySelector(".parent-container").addEventListener("click", (e) => {
            alert("parent-container Was clicked")
        })


