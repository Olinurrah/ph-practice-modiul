const fruits = ["Banana", "Orange", "Apple"];
console.log(fruits);
console.log(fruits.length);
fruits.push("banana", "pinaple")
fruits.unshift("jeckfruit")
console.log(fruits);
const fruits0 = ["Banana", "Orange", "Apple"];
let type = typeof fruits;
console.log(type)

// loop
let n = 0;
while(n < 5){
    console.log("n: ", n)
    n++
}
for(let num = 0; num < 5;num++){
    console.log(num)
}
let i =3;
do{
    console.log(i);
    i++
}while(i <= 5);

let students = ["Rafi","Hasan","Nayeem"];

students.forEach(function(name){
  console.log("Student:", name);
});
let nam = "olinur";

let result = nam[0].toUpperCase() + nam.slice(1);

console.log(result);
