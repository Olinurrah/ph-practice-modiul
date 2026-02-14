let cells = 0;
function cellToFuren(cell){
    const cellcius = cell * 9/5 + 32;
    return cellcius
}
//console.log(cellToFuren(cells));
 // t2
let numbers = [5,6,11,11,12,12,98, 5]
   let repeatNum = [];
function findRepeatedNumber(number){
 
    for(const item of number){
        if(repeatNum.includes(item) === true){
            repeatNum.push(item);
        }
        
       
    }
    return repeatNum;
}
let result = findRepeatedNumber(numbers);
// console.log(result);  

let text1 = "Keep coding keep shining";
let sentens = "I am learning Programming to become a programmer";
let longest = " ";
function longestWord(sentens){
    let words = sentens.split(" ");
    for(let word of words){
        if (word.length > longest.length){
            longest = word;
        }
    }
    let letters  = sentens.split("")
    let letterContainer = "";
    for (const item of letters){
        // letterContainer.push(item);
        letterContainer += item;

    }
    console.log(letterContainer.replaceAll(" ",""));
    // console.log(letterContainer.length())
    let letterSum = letters.join("")
    //  console.log(letters,letterSum);
    // return longest;
    // console.log(words)
}
let bigWord = longestWord(text1);
console.log(bigWord);