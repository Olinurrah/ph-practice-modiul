// for (let i = 0 ; i <= 20 ; i++){
//    if(i % 2 === 0){
//     console.log(i)
//    }
// }
let = sum = 0;
for (let i =0 ; i < 20 ; i++){
    if(i % 2 !== 0){
        console.log(i);
        sum = sum + i;
        console.log( "sum: ",sum);
    }
}console.log(sum);


let fruits =["kola", "banana","apple","jeckfruit"];
for(let fruit of fruits){
    console.log(fruit);
    console.log('I want to eat')
}