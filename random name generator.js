
//   const data = {
//   propA: 10,
//   propB: 20,
//   propC: 30
// };

// // Get all keys of the object into an array
// const keys = Object.keys(data); // ["propA", "propB", "propC"]

// // Generate a random index for the keys array
// const randomKeyIndex = Math.floor(Math.random() * keys.length);

// // Get the random key
// const randomKey = keys[randomKeyIndex];

// // Access the value using the random key
// const randomValue = data[randomKey];

// console.log(`Random key: ${randomKey}, Random value: ${randomValue}`);

// let rand = Math.random()
// let first, second, third;
// // 0 0.33 0.66 1

// // // Lets generate the first word       
// if (rand < 0.33) {
//     first = "Crazy"
// } else if (rand < 0.66 && rand >= 0.33) {
//     first = "Amazing"
// } else {
//     first = "Fire"
// }
// // Lets generate the second word        
// rand = Math.random()
// if (rand < 0.33) {
//     second = "Engine"
// } else if (rand < 0.66 && rand >= 0.33) {
// //     second = "Foods"
// } else {
//     second = "Garments"
// }
// // Lets generate the third word       
// rand = Math.random()
// if (rand < 0.33) {
//     third = "Bros"
// } else if (rand < 0.66 && rand >= 0.33) {
//     third = "Limited"
// } else { third = "Hub" }
// console.log(`${first} ${second} ${third}`)  

let obj1 = {
    1:'Crazy',2:'Amazing',3:'Fire',4:'stunning'
};
// let obj2 = {
//     1:'Engine',2:'Foods',3:'Garments',4:'Electronics'
// };
// let obj3 = {
//     1:'Bros',2:'Limited',3:'Hub',4:'Boutique',
// };
for (const key in obj1) {
    let ran1 = obj1[key];
    ran1 =  Math.floor(Math.random()*key )+1
    
    
    
    console.log(ran1);
}
// let x= obj1.values();
// let ran2 =  Math.floor(Math.random() *4)+1
// let ran3 =  Math.floor(Math.random() *4)+1
// ran1 = obj1[key];
// console.log(`${a},${ran2},${ran3}`);

