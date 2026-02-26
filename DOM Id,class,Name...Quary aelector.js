                            // ...Id,class,Name...Quary aelector...matches,colosest,contain

// The document.getElementsByName() method in JavaScript is primarily used to access groups of form elements that share the same name attribute.

// ..............document.getElementsByClassName()
// ..............document.getElementsById()
// ..............document.getElementsByTagName()
// ..............document.getElementsByName()

// ..............document.querySelector()      
// ..............document.querySelectorAll()     

// NOTES:-
//  1---ClassName starts with "."  &  Id starts with "#
//  2---Q S All,ClassName,TagName,Name        return an array collection / nodelist (use for,forEach loop to get)



//...............................SOME MORE methods...............................


//                                      matches
//                                    return  true/false

// let mtch = document.querySelector('span').matches("#sp1") //matches will see... #sp1 span tag main ha ya nhe
// console.log(mtch);


//                                      colosest
//                                 return "tag" if matches

// let clst = document.querySelector('span')//closest will start from span tag if matches('#container') than return span tag if Not it will look its parant one by one
// console.log(clst.closest('#container'));


//                                      contains
//                                  return  true/false

let cnt1 = document.querySelector('div')
let cnt2 = document.querySelector('span')
let x = cnt1.contains(cnt2)
console.log(x);//true
//array ya string py ye method kam nhe kry ga blky single element ko check krta ha
//is leyy getElementsByTagName(all div will return) ke bjayy querySelector(only first one div willreturn) use ken
// one elem is contains in another elem???

