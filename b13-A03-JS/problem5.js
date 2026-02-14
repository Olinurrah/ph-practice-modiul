/*function signature/sample */
//   let text = 7965976;
  let text = "I am a little honest person"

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
     let token = textCount.length;
     return { longwords: longestWord, token: token }
}

let output = analyzeText(text);
console.log(output);






/**
 * 
 *  // textCountHolder.push(textCount);
    // console.log(textCountHolder);

    // // console.log(letterContainer.replaceAll(" ",""));
    //  for(let i = 0 ; i > textCountHolder.length(); i++){
    //     console.log(i);

    // }
 */