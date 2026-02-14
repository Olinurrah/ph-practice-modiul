let numbers = [20,2,3,4,25,66,77,43];
function minNum(number){
    let min = number[0];
for(const num of number){
    if(num < min){
        min = num;
    }
    // console.log(num);
}
return min;
}
// let result = minNum(numbers);
// console.log(result);


//19-5
/*
const products = [
    { mane: "shop",      price:100},
    { mane: "thothpest", price:200},
    { mane: "brash",     price:300},
    { mane: "woter",     price:40},
    
]
function getShopingTotal (products){
     let totalPay = 0;
    for (const product of products){
       totalPay = totalPay + product.price 
    }
    return totalPay
}

let result = getShopingTotal(products);
console.log(result);
*/
// 19-6 

function fullname (first){
    if(typeof first !== 'string' || first== "' '" || first== Array.isArray(first) || first === 'object'){
        console.log("Invalid")
    }
    const full = first + " " +"second";
    return full

}
let str = [3,4,5,];
let result = fullname(str);
console.log(result);