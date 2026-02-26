//............................HTML Attribute methods (changing in DOM).......................

//We can get and change any type of style of elements and there inner text as well



//..........................hasAttribute..............
// ...........('element name').hasAttribute('attribute name')
console.log(document.querySelector('.attri').hasAttribute('style'));//if an attribute exists or not in an element(return true/false)




//..........................getAttribute..............
// ...........('element name').getAttribute('attribute name')
console.log(document.querySelector('.attri').getAttribute('style'));//getting an attribute,... returne (display: flex;)



//..........................setAttribute..............
// ...........('element name').setAttribute('attribute name')
console.log(document.querySelector('.attri').setAttribute('style','display:inline'));//we can set/update an attribute,... now it will returne (display:inline) instead of(display: flex;)
console.log(document.querySelector('.attri').setAttribute('style', 'display:inline'));//getting an attribute,... returne (display: flex;)
console.log(document.querySelector('.attri').getAttribute('style'));//now it has been change returne(display:inline)
console.log(document.querySelector('.color3').style.backgroundColor = "skyblue");//if you want to add an attribute through j.s 



//..........................removeAttribute..............
//...........('element name').removeAttribute('attribute name')
console.log(document.querySelector('.attri').removeAttribute('style'));//remove an Attribute



//..........................all attributes..............
//...........('element name').attributes('attribute name')
console.log(document.querySelector('.attri').attributes);//get collection of all attributes 



//..........................designMode = 'on'..............
console.log(document.designMode = 'on');//now you can change any thing and every thing "lively" inside any website through this attribute(this is magic trick)



//.....................MORE PRECTICE ON STYLE...........
//We can change style of elements and there inner text as well

let div = document.querySelector('div');
div.style.backgroundColor = "skyblue";


div.style.border = "24px";
div.style.borderColor = "purple";
