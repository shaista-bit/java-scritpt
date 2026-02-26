let arr = [67,55,89,98,'students marks',true]
arr[0]=99;//0 is index and index starts from 0 but not length
console.log(arr.length);
arr[6]=100;//add new value
arr[1]=10;//change array's value at index 1
console.log(arr);
console.log( arr.length);//length is counting, it starts from '1'
//arrays are muteable and can be change
// but strings are unmuteable and cannot be change
console.log(typeof arr.length);//length is 6 than type of 6 is number
console.log(typeof arr);//obj
console.log(arr[5]);//true

