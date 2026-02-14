// let arrNum = [3,44,33,2,12,23,44,50]
// function evenNumber (numbers){
//     const evens = [];
//     for(let number of numbers){
//         if(number % 2 === 0){
//             console.log(number);
//             evens.push(number);
//         }
//     }return evens
// }
// evenNumber(arrNum);


// sumOfEvenNumber
/*
function sumOfEvenNumber(numbers){
    let sum = 0;
    for(let number of numbers){
        if(number % 2 === 0){
            console.log(number);
            sum = sum + number
        }
    }return sum;

}
let sum =sumOfEvenNumber(arrNum);
console.log(sum);
*/
// T1

// function fourP(p1,p2,p3,p4){
//     let mulipli = p1*p2*p3*p4;
//     return mulipli   
// }
// let params = fourP(2,3,4,5);
// console.log("multy ",params);


// //t2
// function oddEven(number){
// if(number % 2 === 1){
//     console.log(number * 2)
// }
// else{
//     console.log(number / 2);
// }
// }

// console.log(oddEven(9));

// t3
// let arr = [ 20,30,10,50,40];
// function makeAvg(numbers){
//     let sum = 0;
//     for (let number of numbers){
//         sum = sum + number
//         console.log(sum)
//     }
//     let  Abg = sum / numbers.length;
//     return Abg;
// }
// let result = makeAvg(arr);
// console.log(result);

//t4
/* 
 let arr = str.split("")
    console.log(arr)
    for (let item of str){
        if(item === "0"){
            console.log(item);
            item++;

        }
    }
*/

/**
 * let binaryString = "001100";
function count_zero(str){
    let count = 0;
    for(let i = 0; i <str.length; i++){
        if(str[i]=== "0") count++;
    }
   return count;


}
let result = count_zero(binaryString);
console.log(result);
 * 
 */
// t 5

function odd_even(numbers){
        if (numbers % 2 === 0){
            console.log("even");
        }else{
            console.log("odd")
        }
    

}
let odd = odd_even()