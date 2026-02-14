 // t2
// let numbers = [5,6,11,11,12,12,98, 5]
let numbers = ["a","b","c","d","b","c"]
   let repeatNum = [];
function findRepeatedNumber(number){
 for (let i = 0; i < number.length ; i++){
    for (let j = i + 1; j < number.length; j++){
        if(number[i] == number[j] && !repeatNum.includes(number[i])){
            repeatNum.push(number[i])
        }
    }
 }
  return repeatNum;
}

let result = findRepeatedNumber(numbers);
  console.log(result);  
// 
// let a = 30
// let b= 11
// let c = 11/1.4
// console.log(parseFloat(c.toFixed(3)))