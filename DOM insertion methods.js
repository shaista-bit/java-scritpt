//............................DOM insertion methods(insert an elem)..................

// normally we use these methods to add a coming elements into HTML by J.S that update  the file without page relode
// following methods helps to add the new element into existing HTML element

// 1-prepend---inside top of the element
// 2-append---inside end of the element
// 3-before---outside top of the element
// 4-after---outside end of the element
// 5-replaceWith---replace the new element by the existing HTML element
//insertAdjacent HTML/Text/Element(it can add a HTML(string)/Text/Element into HTML element )
//..........options insertAdjacent ...(insertAdjacentHTML, insertAdjacentText,insertAdjacentElement)

/* ("afterbegin".......it insert HTML/Text/Element into HTML element at the after begining)
...(start hony k bad insert kry ga)
("afterend".......it insert HTML/Text/Element just after the HTML element)
...(elem start hua pher end ho gya tb aap ne new vala insert krdeya)
("beforebegin".......it insert HTML/Text/Element before HTML element) 
...(pehly new elem insert ho ga bad main HTML elem aay ga)
("beforeend".......it insert HTML/Text/Element just before the HTML element end)
...(HTML element k end py but inside new elem insert ho ga) */


//.........................prepend method...

//First we  will creat an element than we insert it into existing HTML elem

// Ex:1
let Btn = document.createElement('button');
Btn.class = 'myBtn';
Btn.innerText = 'click me';
Btn.style.color = 'white'
Btn.style.backgroundColor = 'red'
Btn.style.borderColor = 'skyblue'
console.log(Btn);
//now we want to add Btn(element) into second div that is  "('body').children[2]"
//frist we will access this second div (div2) 
let div2 = document.querySelector('body').children[2];
console.log(div2);
//now we use one of some methods(prepend, append, before, after & replaceWith)
div2.prepend(Btn);

// Ex:2
let div = document.createElement('div');
div.innerText = "I'm a div";
div.style.color = 'white'
div.style.backgroundColor = 'green'
div.style.borderColor = 'skyblue'
console.log(div);
let div3 = document.querySelector('body').children[2];
console.log(div3);
div3.prepend(div);


//........................before...

let btn = document.createElement('button');//createElement
btn.class = 'myBtn';
btn.innerText = 'ok';
console.log(btn);
let table = document.querySelector('table');// getting existing HTML element
console.log(table);
table.before(btn);//adding the new element(btn) into old existing element


//.......................after...

let div = document.createElement('div');//createElement
div.class = 'di';
div.innerHTML = 'I am a div and i am inserted by <b>Eshaal Zahra</b>';
console.log(div);
let para = document.querySelector('p');// getting existing HTML element
console.log(para);
para.after(div);//adding the new element(btn) into old existing element


//......................replaceWith...

let Newdiv = document.createElement('div');//createElement
Newdiv.class = 'di';

Newdiv.innerHTML = ' <b>replaceWith---replace the new element by the existing HTML element</b>';
console.log(Newdiv);
let pre = document.querySelector('pre');// getting existing HTML element
console.log(pre);
pre.replaceWith(Newdiv);//adding the new element(btn) into old existing element
console.log(pre.replaceWith(Newdiv));





//........................//insertAdjacent HTML/Text/Element.......................

//what if you want to add a string in html instead of an element
//This is another way to add an element, text or html


// ...........................beforebegin...

let big1 = document.querySelector('small'); //getting the tag by initialization
big1.insertAdjacentHTML("beforebegin","<b>............insertAdjacent HTML/Text/Element</b>")// you inserted a tag
console.log(big1);//than add into HTML, Text OR Element


// ...........................beforeend...

let bg = document.querySelector('small');
bg.insertAdjacentHTML("beforeend","<b>............insertAdjacent HTML/Text/Element</b>")// you inserted a tag
console.log(bg);


// ...........................afterbegin...

let big = document.querySelector('small'); //getting the tag by initialization
 big.insertAdjacentHTML('afterbegin',"<p>insert the text </p>");// you inserted a tag
console.log(big);//than add into HTML, Text OR Element


// ...........................afterend...

// let big = document.querySelector('small');
// big.insertAdjacentHTML("afterend","<b>............insertAdjacent HTML/Text/Element</b>")// you inserted a tag
// console.log(big);



//.........................node.remove()................

let a = document.querySelector('h1');// get an elem
console.log(a.remove());//removed from DOM



//............................className and classList.................................

//1-classList

let container = document.querySelector('.container').classList
// let container = document.querySelector('.container').className // returns className
console.log(container);


//2- add a class

let myclass = document.querySelector('.myclass').classList.add("newclass");
console.log(myclass);
let container1 = document.querySelector('.container').classList.add('container1')
console.log(container1);


//3- remove a class

// let container2 = document.querySelector('.container').classList.remove('container1')
// console.log(container2);


//4-toggle a class

// (toggle means => add a class if it is not existed OR, remove the class if it is already existe)
let container3 = document.querySelector('.container').classList.toggle('container3')
console.log(container3);


//4-contains a class

let container4 = document.querySelector('.container').classList.contains('container3')
console.log(container4);



