// const computer ={
//     brand : "hp",
//     prize:200000,
//     processors: "rizen9",
//     ssd: "500gb"
// }
// const keys = Object.keys(computer);
// console.log(keys);//poperty output


// const values = Object.values(computer);
// console.log(values);//values output

//nested object
const college = {
    name : "leading uv",
    location : "zindabazar",
    course : [
        "medical", "cse", "electical enginearing","nobel"

    ],
    facalty : {
        brand: "bmw",
        speed : "200mlh"
    }

}
// delete college.course;
college.facalty = {fuele:"50l"}
// console.log(college.facalty);
// console.log(college)

// for (let key in college){
//     console.log(key, college[key]);
// }

"name" in college;