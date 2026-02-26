// children, parent & sibiling nodes

//.............................All Nodes.....................
// console.log(document.body.childNodes);
// console.log(document.body.childNodes[1]);
// console.log(document.body.childNodes[1].firstChild);
// let nodes = document.body.childNodes[1].firstElementChild
// console.log(nodes);


//.............................Element Nodes.....................
// let node = document.body.childNodes[1].firstElementChild.parentElement
// console.log(node);
// let x = document.body.firstElementChild      //<div id="container">....</div> it is eQual to childNodes[1]
// let x = document.body.firstElementChild.firstElementChild //<h1>Java Script course is stars now <span>sigma course</span></h1>
// let x = document.body.firstElementChild.childNodes        //NodeList(13) [text, h1, text, div.box, text, div.box, text, div.box, text, div.box, text, div.box, text]
// let x = document.body.firstElementChild.children    //HTMLCollection(6) [h1, div.box, div.box, div.box, div.box, div.box]
// let x = document.body.firstElementChild.children[0]     //<h1>Java Script course is stars now <span>sigma course</span></h1>
// let x = document.body.firstElementChild.children[0].nextElementSibling      //<div class="box">box1</div>
// let x = document.body.firstElementChild.children[3].previousElementSibling      //<div class="box">box2</div>
// let x =  document.body.firstElementChild.firstElementChild.parentElement    //<div id="container">..</div>
// console.log(x);


