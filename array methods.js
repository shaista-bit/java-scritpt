// ...............................array methods...........................................

// ...arr.tostring()...arr ko str bnata ha
// ...arr.from()...string ko array bnata ha
// ...arr.join()
// ...arr.pop()
// ...arr.push()
// ...arr.delete arr[index]
// ...arr.reverse()
// ...arr.shift()
// ...arr.unshift()
// ...arr.cocat()
// ...arr.sort()
// ...arr.splice()
// ...arr.slice()





// kuch array methods new array return krty han 
// kuch methods us he arry main cahange kr k us he array ko vapas return kr dyty han Ex: arr.pop(),   arr.push(), delete arr[index],sort()

//................NOTE:
//....The one who shifts is Pop's brother...('shifts' begining sy elem ko delete krta ha jbky 'Pop' end sy delete krta ha)
//....The one who unshifts is Push's brother...('unshifts' begining main elem ko add krta ha jbky 'Push' end main add krta ha)





// // 1-........ arr.toString

// // convert an array to a string
// let arr = [1,2,3,3,4,5,6,6,7];
// let a = arr.toString()//now b is a string
// console.log(a);


// 2-........ arr.joine()

// //it join all the erray elements using a saparator(sary elem aaps main jur jaen gy or hr elem k sath joining word(saparator) aajayy ga)
// let arr = [1,2,3,3,4,5,6,6,7];
// let b = arr.join(' & ');
// console.log(b);//1 & 2 & 3 & 3 & 4 & 5 & 6 & 6 & 7 
// console.log( typeof b);//string


// 3-........ arr.pop()

//delete last elem and return poped elem
// let arr = [1,2,3,3,4,5,6,6,7];
// let c = arr.pop();//delete last elem 
// console.log(arr);//change & return the orignal array(orignal array ko change krta ha new array nhe return krta)
// console.log(arr,c);//return poped elem '7'


// 4-........ arr.push()

// let arr = [1,2,3,3,4,5,6,6,7];
// let d = arr.push(33)//push (33) an elem at the end of the array
// console.log(arr);
// console.log(d);//returns new array length


// 5-........ arr.shift()

// let arr = [1,2,3,3,4,5,6,6,7];
// let e = arr.shift()//remove the first elem from the array
// console.log(arr);
// console.log(e);


// 6-........ arr.unshift()

// let arr = [1,2,3,3,4,5,6,6,7];
// let e = arr.unshift(44)//add an elem to the begining of the array
// console.log(arr);//and return new array length
// console.log(e);


// 7-........ delete arr[index]

// let arr = [1,2,3,3,4,5,6,6,7];
// delete arr[0];
// // console.log(arr);// return ...[ <1 empty item>, 2, 3, 3, 4, 5, 6, 6, 7 ]
// console.log(arr.length);//...... 9 (it means length does not effect)length utni he rhy ge


// 8-........ cocate()

//2 arrays ko aaps main jor dyta ha or new arr return krta ha
//pehlyvala chan ge nhe hota
// let arr = [1,2,3,3,4,5,6,6,7];
// let arr1 = [22,33,44,66,55,77];
// let arr2 = [98,765];
// let x2 = arr.concat(arr1,arr2);
// console.log(x2);// return[1,  2,   3,  3,  4,  5,  6, 6,  7,  22, 33, 44, 66, 55,77, 98, 765]

// let str = 'Faria'
// let obj = {
//     1:'faria',
//     2:'maria',
//     3:'hira'
// }
// let x = arr.concat(str,obj);
// console.log(x);


// 9-............reverse()

// //reverse the order of an arry
// let arr = [1,2,3,3,4,5,6,6,7];
//  let x = arr.reverse()
//  console.log(x);//[7, 6, 6, 5, 4, 3, 3, 2, 1 ]
 

// 10-............sort()

// //alphabetically set the order of elements in array
// let arr = [220,0,1,8,33,4,50,90,6,7];
// arr.sort()//[0, 1, 220, 33,  4, 50, 6,  7,  8, 90 ]... digit ka first num dykha jata ha(alphabatically sort krta ha)
//  console.log(arr)


 // 11-............splice()

//  //deyy gay index st start kr k delete krta ha 
// let arr = [220,0,1,8,33,4,50,90,6,7];
// let NewArr = arr.splice(1,3,44444,10);//index [1]sy start krna ha & 3 num delete krny han [ 0, 1, 8 ]
// //(1,3,44444,10) iss main '1' is index & '3' is count (that how namy element you want to delete) & 44444,10 delete huy elem ke jaga add ho jayen gy
// console.log(NewArr);//return[ 0, 1, 8 ] jo elem delete keyy han
// console.log(arr);// [220, 33, 4, 50, 90,  6, 7]


// 12-............slice()

// //jysy cake cut kr k 1 piece bahr nekalty han vysy he slice( )kam krta ha 
// let arr = [0,1,2,3,4,5,6,7,8,9,10];
// let x = arr.slice(4) //return[4, 5, 6, 7, 8, 9, 10]
// console.log(x);
// let y = arr.slice(4,8); // return[ 4, 5, 6, 7]4 sy 8 index tk elem ko nikal kr new array bna do but index 8 will not include in it
// console.log(y);



