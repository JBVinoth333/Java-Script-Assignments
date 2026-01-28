// console.log("Discount Calculator");
// let purchase = prompt("Enter the purchase amount");
// if (purchase > 1000){
//     let final = (purchase - (purchase * 10) / 100);
//     console.log(`Purchase price = ${purchase}`);
//     console.log(`Final price = ${final}`);
// }
// else{
//     let final = purchase;
//      console.log(`Purchase price = ${purchase}`);
//     console.log(`Final price = ${final}`);
// }






// console.log("Login System");
// let pass = prompt("Enter the password : ");
// if (pass == "admin123"){
//     console.log("Login Successful");
// }
// else{
//     console.log("Invalid Password");
// }







// console.log("Password Length Check");
// let passlength = prompt("Enter the password : ");
// if (passlength.length > 8 ){
//     console.log("Strong Password");
// }
// else{
//     console.log("Weak Password");
// }



// console.log("Short Long Short");
// let x = prompt("Enter the first string : ");
// let y = prompt("Enter the second string : ");
// if ( x.length < y.length){
//      small = x;
//      big = y;
// }
// else {
//      small = y;
//      big = x;
// }
// sls(small,big);
// function sls(small,big){
//      console.log(small+big+small);
// };







// console.log("leap year or not");
// let year = prompt("Enter the year : ");
// if ( (     ( (year % 4 ) == 0)      &&        !((year % 100)  == 0)            ) || ((year % 400) == 0) ){
//     alert ("This is a leap year");
//     console.log("This is a leap year");
// }
// else{
//       alert ("This is not a leap year");
//     console.log("This is not a leap year");
// }



// console.log("Odd or Even with Zero Check");
// let numCheck = prompt("Enter the number : ");
// numCheck = (+numCheck);
// if ( numCheck == 0){
//     alert("Zero");
//     console.log("Zero");
// }
// else if (( (numCheck % 2) == 0) ){
//     alert("Even");
//     console.log("Even");
// }
// else if ( ((numCheck % 2) == 1 || -1) ){
//       alert("Odd");
//     console.log("Odd");
// }
// else{
//   alert("This is not a number");
//     console.log("This is not a number");
// }






// console.log("Quarter of the month");
// let month = Number(prompt("Enter the month number 1 to 12 : "));
// switch (month) {
//     case 1:
//     case 2:
//     case 3:
//     alert (`${month} is part of the first quarter`);
//     console.log(`${month} is part of the first quarter`);
//     break;
//     case 4:
//     case 5:
//     case 6:
//     alert (`${month} is part of the second quarter`);
//      console.log(`${month} is part of the second quarter`);
//      break;
//     case 7:
//     case 8:
//     case 9:
//     alert (`${month} is part of the third quarter`);                                         
//     console.log(`${month} is part of the third quarter`);
//     break;
//     case 10:
//     case 11:
//     case 12:
//     alert (`${month} is part of the fourth quarter`);
//    console.log(`${month} is part of the fourth quarter`);
//    break;
//    default :
//    alert (`${month} is a invalid number`);
//    console.log(`${month} is a invalid number`);
// }




// console.log("greater than 100 ");
// let hun = Number(prompt("Enter the number"));
// (hun > 100)? console.log(`${hun} is greater than 100`) : console.log(`${hun} is less than 100`);


// let now = new Date();
// let hour = now.getHours();
// let greeting;
// if (hour < 12) {
//   greeting = "Good Morning!";
// } else if (hour < 18) {
//   greeting = "Good Afternoon!";
// } else {
//   greeting = "Good Evening!";
// }
// alert(greeting);
// console.log(greeting);


// console.log("Calculator");
// let fnum = Number(prompt("Enter the first number : "));
// let snum = Number(prompt("Enter the second number : "));
// let ope = prompt("Choose the operator  + , - , * , / , % : ");
// if (ope == "+"){

// alert(`Answer is ${(fnum + snum)} `);
// console.log(`Answer is ${(fnum + snum)} `);
// }
// else if(ope == "-"){

// alert(`Answer is ${(fnum - snum)} `);
// console.log(`Answer is ${(fnum - snum)} `);
// }
// else if(ope == "*"){

// alert(`Answer is ${(fnum * snum)} `);
// console.log(`Answer is ${(fnum * snum)} `);
// }
// else if(ope == "/"){

// alert(`Answer is ${(fnum / snum)} `);
// console.log(`Answer is ${(fnum / snum)} `);
// }
// else if(ope == "%"){

// alert(`Answer is ${(fnum % snum)} `);
// console.log(`Answer is ${(fnum % snum)} `);
// }
// else{
//     console.log("Enter the valid operator");
// }









// console.log("switch ");
// let traff = prompt("Enter the traffic color : ");
// switch (traff) {
//     case "red":
//     alert("Stop");
//     console.log("Stop");
//     break;
//     case "yellow":
//     alert ("Get ready");
//     console.log("Get ready");
//     break;
//     case "green":
//     alert ("Go");
//     console.log("Go");
//     break;
//     default:
//     alert("Invalid signal");
//     console.log("Invalid signal");
// }











console.log("Character Check");
let char = prompt("Enter the aalphabetic character : ");
if (char == "a" || "e" || "i" || "o" || "u" ){
    alert(`${char} is a vowel charactor`);
    console.log(`${char} is a vowel charactor`);
}
else{
     alert(`${char} is not a vowel charactor`);
    console.log(`${char} is not a vowel charactor`);
}





























































