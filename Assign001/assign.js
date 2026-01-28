console.log("1.Shopping Bill Calculator");
let a = 250;
let b = 150;
let c = 100;
let total = a + b + c ;
let final = total - total *10/100;
console.log(`a = ${a}`);
console.log(`b = ${b}`);
console.log(`c = ${c}`);
console.log(`total = ${total}`);
console.log("discount = 10% ");
console.log(`Final = ${final}`);









console.log("2. Exam Result Check");
let Tamil = prompt("Enter your Tamil subject marks");
let English = prompt("Enter your English subject marks");
let Maths = prompt("Enter your Maths subject marks");
let Science = prompt("Enter your Science subject marks");
let Social = prompt("Enter your Social subject marks");

let average =Number((  (Number(Tamil)  + Number(English) + Number(Maths) + Number(Science) + Number(Social)) / 5));
console.log(average);
if  ( average < 50 ){
    alert("Yor are fail, Try again and never give up!");
    console.log("Yor are fail, Try again and never give up!");
} 
else{
    alert("You are pass!");
    console.log("You are pass!");
}











console.log("3. area of a rectangle ");
let length = 12;
let width = 8 ;
console.log("formula - l*b")
console.log(`length = ${length}`);
console.log(`width = ${width}`);
console.log(`area of rectangle is ${(length * width)} units`);




console.log("4.area of the circle");
console.log("formula pi*r^2");
let radius = 7;
console.log(`area of circle = ${(3.14*(radius**2))} units`);








console.log("5.Fahrenheit");
console.log("[ C × (9/5) + 32 ]")
let temp = 30 ;
const far = 33.8;
console.log(`temperature to Fahrenheit is ${(30*(9/5)+32)}`);







console.log("6. population");
let pop = 1000;
let inYear = 1;
console.log(`population after 5 years = ${(pop + inYear *5)}`);




console.log("7.Expense Tracking");
let ex1 = 100 ;
let ex2 = 200 ;
let ex3 = 563 ;
let totalex = (ex1 + ex2 + ex3);
console.log(`expense1 = ${ex1}`);
console.log(`expense1 = ${ex2}`);
console.log(`expense1 = ${ex3}`);
console.log(`total expense = ${totalex}`);




console.log("8. User Age Calculation");
let birthYear = prompt("Enter your birth year");
let currentYear = prompt("Enter the current year");
let age = (currentYear - birthYear);
console.log(`Birth year = ${birthYear}`);
console.log(`Current yera = ${currentYear}`);
console.log(`Your age = ${age} years`);









console.log("9.bookstore ");
let bookNaruto = {
    name:"Naruto",
    authour: "Masashi Kishimoto",
    bookstore:"Shonen jump",
    audiuence:"All people"
};
console.log(bookNaruto);








console.log("10.Student Record:");
let record= {
    name:"Vinoth",
    school:"GHSS",
    classx:12,
     physics: phs = {
          recordsubmit:"submit",
          marks:20
    }  ,
     chemistry: che = {
          recordsubmit:"submit",
          marks:18
    }  
};
console.log(record);






console.log("11.Movie Information");
let movie ={
    name:"Friends",
    hero:"vinoth",
    heroien:null,
    budget:"0.1rs",
    Catogary: cat = {
        Audieuence:"all people",
        Romance:"NO",
        Comedy:"vadivel"
    },
    othercharctors : ["Nantha","Kowsik","Hari","Sri ram","Dharshan"]
};
console.log(movie);







console.log("10.Weather Report");
let whether ={
    location:"Tenkasi",
    temperature:"1000 deg celcius",
    cloudy:"lightly",
};
console.log(whether);

























































