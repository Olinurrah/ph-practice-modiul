/*function signature/sample */
//  let obj = "!@#"
  let obj = ["Raj"]
// let obj ={right: 50, wrong: 10, skip: 40 }
//  let obj = { right: 67, wrong: 23, skip: 10 }

function finalScore (omr) {

    if(typeof omr !== 'object' || omr === null || 
       Array.isArray(omr)){
        return "Invalid";
    }

    let {right,wrong, skip} = omr;
    if (
        typeof right !== 'number' ||
        typeof wrong !== 'number' ||
        typeof skip !== 'number' 
    ){
        return "Invalid";
    }
    let total = right + wrong + skip;
        //  console.log(total);
        if (total !== 100){
            return "Invalid";
        }
        
    let rightMarks = +1;
    let wrongMarks = 0.5;
    let skipMarks = 0;  

     let rightScore =right * rightMarks ;
     let wrongScore =wrong * wrongMarks;
     let skipScore = skip * skipMarks;

      let totalScore = rightScore - wrongScore + skipScore;
      totalScore = Math.round(totalScore);
     return totalScore;
}


let result = finalScore(obj)
console.log(result);