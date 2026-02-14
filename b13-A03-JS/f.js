//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount){
    if(typeof currentPrice !== 'number' ||
         typeof discount  !== 'number'  ||
         isNaN(currentPrice) ||
         isNaN(discount)||
         discount < 0 || discount > 100){
          return "Invalid";
}
    let discountPrice = currentPrice * discount /100 ;
    let discountpay = currentPrice - discountPrice;
         return discountpay.toFixed(3);
}


//Problem-02: OTP Validation for Zapshift
/*function signature/sample */
function validOtp(otp) {
    if(typeof otp !== 'string' ){
        return "Invalid"
    }else if(otp.length === 8 || otp == otp.startsWith("ph")){
       return true;
    }else{
       return false;
    }
   
}


//Problem-03: BCS Final Score Calculator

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


//Problem-04: Upcoming Gono Vote

function gonoVote(array) {
    if(!Array.isArray(array)){
        return "Invalid";
    }
    let hacount = 0;
    let nacount = 0;
    for (let arr of array){
        if(arr == "ha" ){
            hacount++
        }else{
            nacount++;
        }   
    }
    if( hacount > nacount ){
        return true
    }else if( hacount == nacount ){
        return "equal"
    }else{
        return false
    }   
}

//Problem-05: Text Analyzer for an AI Company
function  analyzeText(str) {
    if(typeof str !== 'string' ||
       str == ' ' ||
        str == ""
     ){
        return "Invalid";
    }
    let words = str.split(" ");
    let longestWord ='';
    for(let word of words){
        if (word.length > longestWord.length){
            longestWord = word;
        }
    }
    
    // text lenght 
    let letterContainer = "";
    let letters  = str.split("");
    for (const word of letters){
        letterContainer += word;   
    }
    //santens counte without space
    let textCount = str.replaceAll(" ","");
     let token =textCount.length;
     return { longwords: longestWord, token: token }
}


