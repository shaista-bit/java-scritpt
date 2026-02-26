        // .......................... DOM Element Properties........................

// 7 DOM Element Properties

//............tagName

console.log(document.querySelector('.container1').tagName);//only for elements


//............tagName

console.log(document.querySelector('.container1').nodeName);// for all types of node(elementnode, commentnode, textnode,)


//............innerHTML

console.log(document.querySelector('.sp1'));//getting Element 
console.log(document.querySelector('.sp1').innerHTML);// inner HTML of "sp1" will show
console.log(document.querySelector('.container1').innerHTML);// all inner HTML will show including inner element as well.,.. such as (Java Script course stars now <span class="sp1">sigma course</span>)
console.log(document.querySelector('.sp1').innerHTML = 'Hy I am Sana');//*** you can change inner HTML

//............outerHTML

console.log(document.querySelector('.container1').outerHTML);// element will show(that you get by a selector) + including all inner elements and there text

//............innerText

console.log(document.querySelector('.hadings').innerText);//inner text will show only
console.log(document.querySelector('.container1').innerText);//containner & sp1 ..dono ke text show ho ge
// console.log(document.querySelector('.container').innerText = 'you are great');//*** you can change inner text

// ...........textContent

console.log(document.querySelector('.container1').textContent);// it will give you only all text,minus all tages of the selected element(including all elements inside the container class element )
console.log(document.querySelector('.hadings').textContent);

// ...........hidden

console.log(document.querySelector('.container1').hidden);//you can check if it is hidden or not
console.log(document.querySelector('.container1').hidden = true);//you can give a condition to your tag, that it is hidden,....than it will show it is hidden by returning true in console ,... it will also add a ahidden attribute in html  


