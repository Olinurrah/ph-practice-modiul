/*function signature/sample */
 let  arr = 98033;
// let arr = ["ha", "ha", "ha", "na"]

// let arr = "ha, na"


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

let result = gonoVote(arr);
console.log(result);