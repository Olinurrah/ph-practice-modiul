



// function mileToKilomiter (maile){
//     const kilo = maile / 1.60934;
//     return kilo;
// }
// console.log(mileToKilomiter(30000));


// function isLearYear(year){
//     if (year % 100 !== 0 && year % 4 === 0 ){
//         return true;
//     }else if (year % 100 === 0 && year % 400 === 0){
//         return true;
//     }else{
//         return false;
//     }
// }
// console.log(isLearYear(2024))

// function oddAverage(numbers){
//     const odds = [];
//     for(const number of numbers){
//         if(number % 2 !== 0){
       
//          console.log(number);
//          odds.push(number);
//     }
//     } console.log(odds)
//     let total = 0;
//     for (const sum of odds){
//       total = total + sum;
// // console.log(count)
//     }
//     let avg = total / odds.length;
//     console.log(total)
//     console.log(avg)

// }


// const numbers = [42, 13, 58, 65, 81, 97,79];
// oddAverage(numbers)
// // console.log(oddAverage(numbers))
// const avgOddNum= function

//

let  num = [42, 13, 58, 65, 81, 97,79];

// for(const odd of num){
//     console.log(odd);
// }

// function oddAvg(num){
//     for (let odd of num){
//         if (num % 2 !== 1){
//         //   console.log(odd)  

//         }console.log(odd)
//     }
// }

// console.log(oddAvg(num))


// no repeat no dublicate

// const arr = ["abul","tabul","sabul","jabul","abul","tabul","kubul"];

// function noDplc(arr){
//     let unique = [];
//    for(const item of arr){
//      if(unique.includes(item) === false)
//     unique.push(item);
//    }return unique
// }
// console.log(noDplc(arr));

const nam = [33,44,33,54,13,44,13,55,54,64,64];
const oddItem = [];
function oddnum(nam){
  for (let item of nam){
    if (nam % 2 !== 0){
      oddItem.push(item)
    }
  }return oddItem
}

console.log(oddnum(nam));

function oddnum(nam){
  let oddItem= [];
  for (const item of nam){
    // console.log(item);
    if(item % 2 !== 0){
      oddItem.push(item);
    }
  }return oddItem
}

console.log(oddnum(nam));

const arr = [1,2,3,4,5,6,7,8,9,10];
const even = [];
const odd = [];
for (let num of arr){
  if (num % 2 === 0){
    even.push(num);
  }else{
    odd.push(num);
  }
}console.log(even, odd);

const price = 3200;
if (price >= 5000){
  const discount = price * 10 / 100;
  const payAmount = price - discount;
  console.log(payAmount)
}else if(price > 2500){
  const discount = price * 5 /100;
  const payAmount = price - discount;
  console.log(payAmount)
}
else{
  console.log(price);
}
