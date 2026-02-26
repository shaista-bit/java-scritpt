// let a = document.title = 'Java Script is amazing language'//change the title in console window
// console.log(a);



// let b = document.body.style.background = 'skyblue'

// document.body.firstElementChild.style.background = 'brown'
// console.log(document.body.children);
// console.log(document.body.children[1].children[1]);//box2
// // let a = document.body.firstElementChild
// // let a = document.body.lastElementChild
// // let a = document.body.firstElementChild.nextElementSibling//div 
// let a = document.body.firstElementChild.nextElementSibling//div 
// console.log(a);

// let boxes = document.getElementsByClassName('box')//Element"s"
// boxes[1].style.background = 'skyblue'
// boxes[0].style.background = 'orange'
// console.log(boxes);
// let x = document.getElementsByTagName('div')[1]
// let x = document.getElementById('container')
// let x = document.getElementsByName('div')

// let x = document.querySelector('div')////box1
// let x = document.querySelectorAll('.box')//return a node collection
// let y = Array.from(x)//convert it(node collection)to array
// let z = y.forEach((col) => {return col.style.color = "red"})
// ...........getElementsByClassName 
// let boxs = document.getElementsByClassName('box')
// boxs[2].style.color = 'red'
// // console.log(boxs);
// let container = document.getElementById('container')
// console.log(container);
// let tag = document.getElementsByTagName('div')
// tag[1].style.color = "red"
// console.log(tag);
//  let p = document.querySelectorAll('.p')
//  console.log(p);

let has = document.querySelector('div').hasAttribute('style')
// let has = document.querySelector('div').getAttribute('style')
// let has = document.querySelector('div').setAttribute('style', 'background: yellow')
let has1 = document.querySelector('div').removeAttribute('style')
// let has = document.querySelector('div').attributes
console.log(has);
console.log(has1);

let elem = document.createElement('div')
elem.innerText = 'I am a div'
elem.className = 'MyDiv'
// let div = document.querySelector('div').append(elem)
// console.log(div);
let div = document.querySelector('div')
// div.insertAdjacentHTML('afterbegin','<h1 class="box , container1">Java Script <span class="sp1">sigma course</span></h1>')
// div.insertAdjacentText('afterbegin','Java Script sigma course')
div.insertAdjacentElement('afterbegin',elem)

console.log(div);
// let container = document.querySelector('p').className
let container = document.querySelector('p').classList
container.add('red')//add ho gi 'red'
container.remove('red')//remove ho gi 'red'
container.toggle('red')//nhe li to lga do
container.toggle('red')//lgi ha to hta do

console.log(container);





