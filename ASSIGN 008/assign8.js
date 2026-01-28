function patterns() {
    let userInput = Number(prompt("Enter the number in patterns : "));
    let pattern1 = rightPascalTriangle(userInput);
    let pattern2 = butterfly(userInput);
    let pattern3 = Kpattern(userInput);
    // let pattern2=reverseNumberTriangle(userInput);
    let pat1 = document.getElementById("pattern1");
    let pat2 = document.getElementById("pattern2");
    let pat3 = document.getElementById("pattern3");
    pat1.innerText = pattern1;
    pat2.innerText = pattern2;
    pat3.innerText = pattern3;
    function rightPascalTriangle(num) {
        let a = "";
        let b = " ";
        let i = 1;
        let j = 1;
        while (i <= num) {
            j = 1;
            while (j <= i) {
                a += "*" + b;
                j++;
            }
            i++;
            a += "\n"
        }
        i = num - 1;
        while (i >= 1) {
            j = 0;
            while (j < i) {
                a += "*" + b;
                j++;
            }
            a += "\n"
            i--;
        }
        return (a);
    };

    function butterfly(num) {

        let a10 = "";
        let b10 = " ";
        let i = 1;
        let j;
        while (i <= num - 1) {
            j = 1;
            while (j <= i) {
                a10 += `*${b10}`;
                j++;
            }
            j = 1;
            while (j <= 2 * (num - i)) {
                a10 += b10 + b10;
                j++;
            }
            j = 1;
            while (j <= i) {
                a10 += `*${b10}`;
                j++;
            }
            a10 += "\n";
            i++;
        }
        i = num;
        while (i >= 1) {
            j = 1
            while (j <= i) {
                a10 += `*${b10}`;
                j++;
            }
            j = 1
            while (j <= 2 * (num - i)) {
                a10 += b10 + b10;
                j++;
            }
            j = 1
            while (j <= i) {
                a10 += `*${b10}`;
                j++;
            }
            a10 += "\n";
            i--;
        }

        return (a10);
    }


    function Kpattern(num) {
        let a16 = "";
        let b16 = " ";
        let i = num;
        let j;
        while (i >= 0) {
            j = 0;
            while (j <= i) {
                a16 += `*${b16}`;
                j++;
            }
            a16 += "\n";
            i--;
        }
        i = 0;
        while (i < num) {
            j = 0;
            while (j <= i) {
                a16 += `*${b16}`;
                j++;
            }
            a16 += "\n";
            i++;
        }
        return (a16);
    }


    return (a7);
};




function sumOfDigits() {
    let userInput = document.getElementById("userInput").value;
    let sum = 0;
    let i = 0;
    while (i < userInput.length) {
        sum += Number(userInput[i]);
        i++;
    };
    document.getElementById("givenNum").innerText = userInput;
    document.getElementById("sum").innerText = sum;
};



function reverseNum() {
    let userInput = document.getElementById("userInput3").value;
    // let arr = [];
    let a ="";
    let i = userInput.length - 1;
    while (i >= 0) {
        a+=userInput[i];
        i--;
    };
    document.getElementById("reverse").innerText =a;
};






function atmPin() {
    let pin = 1234;
    alert("Password is 1234");
    let userInput;
    let i = 1;
    while (i <= 3) {
        userInput = prompt("Enter the ATM pin :  ");
        if (userInput == pin) {
            document.getElementById("pass").innerText = "Access granted.";
            break;
        } else {
            document.getElementById("pass").innerText = "Access denied.";
        }
        i++;
    };
};







function untillZero() {
    let userInput = Number(prompt("Enter the stop number : "));
    let i = 0;
    let a="";
    while (i == 0) {
        if (userInput == 0) {
            document.getElementById("untill").innerText +=  a +userInput + " loop stopped!";
            break;
        } else {
            a+=userInput+",";
            userInput = Number(prompt("Enter the stop number : "));
        };
    };
};


function random() {
    let num;
    let attempt = 0;
    do {
        num = Math.floor(Math.random() * 100);
        if (num == 7) {
            attempt++
            document.getElementById("num7").innerText = `Total attempts is ${attempt} .Number 7 is finded!`;
            break;
        } else {
            document.getElementById("num7").innerText += num + ",";
            attempt++;
        }
    } while (true);
};



function loginSystem() {
    let pin = 1234;
    let userInput;
    // let i=0;
    do {
        userInput = prompt("Enter the password :  ");
        if (userInput == pin) {
            document.getElementById("login").innerText = "Login success.";
            break;
        }
    } while (true);
    userInput = prompt("Enter your name : ");
    document.getElementById("login").innerText = `${userInput}'s login success full.`;
};





function menuSystem() {
    let userInput;
    let balance = 1000;
    let userInputA;
    do {
        userInput = Number(prompt("Enter the option number : "));
        if (userInput == 1) {
            document.getElementById("output1").innerText = "Balance amount $" + balance + "$";
            alert("Balance amount $" + balance + "$");
        } else if (userInput == 2) {
            userInputA = Number(prompt("Enter the amount : "));
            if (userInputA < 1) {
                alert("Enter the valid amout!!");
            } else {
                document.getElementById("output2").innerText = userInputA + "$ deposit successfully!";
                alert( userInputA + "$ deposit successfully!")
                balance += userInputA;
            }
        } else if (userInput == 3) {
            document.getElementById("output3").innerText = "Thankyou!";
            break;
        }
        else {
            alert("Enter the valid input!!!");
        }
    } while (true);
};




function timer() {
    let userInput = Number(prompt("Enter the set time : "));
    for (let i = userInput; i >= 0; i--) {
        setTimeout(() => {
            document.getElementById("timer").innerText = i;
        }, i * 1000);
    }
}


function timesup() {
    let userInput = 10;
    for (let i = userInput; i >= 0; i--) {
        setTimeout(() => {
            document.getElementById("count").innerText = i;
            if(i==10){
                 document.getElementById("count").innerText = "Time’s up!";
            }
        }, i * 1000);
    }
}






// function timesup(){
//     let count=10;
//     while(i=0;count>=0){
//         setTimeout(() => {
//             if(count==0){
//                 document.getElementById("count").innerText = "Time’s up!"
//             }
//             document.getElementById("count").innerText = count;
//             count--;
//                 }, 1000);

//     }
// }


