// 18-2 
function inchToFeet(inch){
let feet = inch / 12;
feet = parseInt(feet);
let inche = inch % 12;
let result =  feet + " ft " + inche + " inch";
return result;
}
let alinur = inchToFeet(75);
// console.log(alinur);


function miterToKilomiter (miter){
    let kilomiter = miter / 1000;
        kilomiter = parseInt(kilomiter);
    let miters = miter % 1000;
    let result = kilomiter + " kilo " + miters + " mt" ;
    return result;
}

let rode = miterToKilomiter(120002);
// console.log(rode);

// m 18-4
let mixnNumbers= [1,12,21,32,23,43,53,56,68];

function oddAverage(numbers){
let oddNum = [];
let oddsum = 0;

for (const number of numbers){
    if (number % 2 === 1){
        oddNum.push(number);
        }    // return oddsum;
}
// console.log(oddNum);


for (const oddItem of oddNum){
    oddsum  = oddsum + oddItem;

}
// console.log(oddsum);


let avg = oddsum / oddNum.length;
return avg
}

let result = oddAverage(mixnNumbers);
// console.log(result)

// 18-5 

let number = [3,3,34,24,23,42,42,1,11,2,22]
let someName = ["ali","oli","joli","ali","koli","joli"];
let noDupliArr = [];
function noDuplicate(array){
for (const item of array){
    if(noDupliArr.includes(item) === false)
    noDupliArr.push(item);
}
return noDupliArr;


}
let output = noDuplicate(number);
// console.log(output)

// 18 - 5

// skip 
// 18 - 6
// 18 - 7


// 18- 8
let a = 5 ;
let b = 7;
console.log(a,b);
a = b