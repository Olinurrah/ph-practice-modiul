 const shop = {
    name :  "gorer bazar",
    location: "dawrai bazar",
    owner : "Olinur Rahman",
 }
//  console.log(shop);
//  shop.product= "honey", "master oil", "nut","chiya seed";
//  shop["discount"]="50%"
// // console.log(shop);
// console.log(shop["name"]);
// shop.discount="60%"
// delete shop.product;
// for (let key in shop){
//     console.log(key, shop[key]);
// }
// console.log(shop);
// Object.values(shop);

// let newobj = {...shop};
// console.log(newobj);
shop.hasOwnProperty("name");

const person ={
    name :"ali ahmed",
    age:30,
    address:{
        rode: "new avenew",
        zip: 1230,
        turning:["east-bangle","street-low"]

    }

}
console.log(person.address.turning[1])

for (let obj in person){
    console.log("1" + ":" +obj);
}

const {name, age} = person;
console.log();

const {
    address:{zip}
} = person;
console.log(zip);


const mobile = {
  brand: "Samsung",
  price: 15000
  mobil = {
  brand: "Iphone",
  price: 15000
}
};
