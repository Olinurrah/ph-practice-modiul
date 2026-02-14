// problem 01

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
    // let discountpayment = (discountpay.toFixed(3));



 return discountpay.toFixed(3);


}
// let result = newPrice(1500,20); 
// let result = newPrice(2000,15); 
//  let result = newPrice(1200,7); 
    let result = newPrice("1000",10);
// let result = newPrice(2000,17.17);
// let result = newPrice(500,"5");

  console.log(result);

//problem 2

// function validOtp(password){
// if(password === password.isString){
//     console.log("Invalid")
// }else{
//     console.log("true")
// }

// }

// let pass = validOtp("ojjjjk10985")



/**
 * function newPrice(currentPrice, discount){
    let discountPrice = currentPrice * discount /100 ;

     console.log(discountPrice)
     let discountpay = currentPrice - discountPrice;
    let discountpayment = parseFloat(discountpay);
if(currentPrice !== "" || discount < 0 && discount > 100){
    return "Invalid";
}
return discountpayment;
}
 */

/**
 * 
 * 
 * function newPrice(currentPrice, discount){
    if(typeof currentPrice !== 'number' || isNaN(currentPrice)  || discount < 0 && discount > 100){
    console.log("Invalid");  
}
    let discountPrice = currentPrice * discount /100 ;
    // console.log(discountPrice)
     let discountpay = currentPrice - discountPrice;
    let discountpayment = (discountpay.toFixed(3));

 return  discountpayment;
}
 */