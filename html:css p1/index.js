const f1 = "bismillahir harmanir rahim";
console.log(f1);

// map practice 21-12-25//
// Map কী? (Very Simple)

// 👉 Map হলো একটা তালিকা (list) যেখানে তথ্য রাখা হয় “key → value” আকারে।

// 📌 বাস্তব জীবনে যেমন:

// Roll number → Student name

// ID → Phone number

// JavaScript Map ঠিক এই কাজটাই করে।

// 2️⃣ Real Life Example (খাতা উদাহরণ 📘)

// ধরো, তোমার খাতায় লেখা আছে:

// Roll	Name
// 1	Rahim
// 2	Karim
// 3	Anik

// 👉 এটাকে JavaScript-এ Map দিয়ে লিখলে:

// let students = new Map();

// students.set(1, 'Rahim');
// students.set(2, 'Karim');
// students.set(3, 'Anik');

// Map create 
let students = new Map();
students.set(1, 'jamal');
students.set(2,  'joshim');
students.set(3, 'mukim');
console.log(students);
studentDelete= students.clear();
console.log(students, studentDelete);