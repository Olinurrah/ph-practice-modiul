/*function signature/sample */
function newPrice(currentPrice , discount ) {
        //  if(currentPrice === isNaN(currentPrice)){
        //     return "Invalid"
        // }  
        let discountPrice = currentPrice * discount /100 ;

    // console.log(discountPrice)
     let discountpay = currentPrice - discountPrice;
     console.log(parseFloat(discountpay));
}


// let result = newPrice(1500,20); 
let result = newPrice(2000,15); 
//let result = newPrice(1200,7); 
//  let result = newPrice("1000",10);
// let result = newPrice(2000,17.17);
// let result = newPrice(500,"5");

console.log(newPrice(result));