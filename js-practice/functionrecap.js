// function tentimes(number){
//     const result = number * 10;
//     return result;
// }
// let output = tentimes(50);
// console.log(output);

// function strSize(str){
//     const size = str.length;
//     console.log(str,size);
//     if(size % 2 === 0){
//         console.log("even size")
//         return true;
//     }else{
//         console.log("odd size");
//         return false;
//     }

// }
// strSize("ooioof")
// strSize("a as to backfff") 

// function sumOfNumbers(numbers){
//     let sum = 0;
//     for( const num of nums){
//         console.log(num);
//         sum =sum + num;

//     }
//     return sum
// }
// const nums = [2,3,1,4,5]
// // const sum = sumOfNumbers();
// // console.log("sum numbers", sum);
// sumOfNumbers(nums);
// console.log(sum);

const nums = [2,3,1,4,5,4,5,3];
function toSumOfNumbers(numbers){
    // console.log(numbers);
    let sum = 0;
    for (let num of numbers){
        sum = sum + num;
    }return sum
}
toSumOfNumbers(nums);
const sum = toSumOfNumbers(nums);
console.log(sum);