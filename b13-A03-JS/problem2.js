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
let otps = "ph-1234"




// let result = console.log(otps);


validOtp(otps);
// console.log(output);



/**
 *  if(typeof otp !== 'string' || otp== "' '" || otp== Array.isArray(otp) || otp === 'object'){
        // console.log("Invalid")
        
        return "Invalid";
    }
    console.log(otp);
 */
function validOtp(otp) {
    if(typeof otp !== 'string' ){
        return "Invalid"
    }else if(otp.length === 8 || otp == otp.startsWith("ph")){
       return true;
    }else{
       return false
    }  
}