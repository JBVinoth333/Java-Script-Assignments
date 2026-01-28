function email() {
    let email = document.getElementById("email").value;
    let domain = email.split("@");
    document.getElementById("domain").innerText = domain[1];;
};



function userNmaeValidate() {
    let userName = document.getElementById("userName").value;
    if (userName.includes(" ") || userName != userName.toLowerCase() || !userName || null) {
        document.getElementById("output2").innerText = "Enter a valid name!";
    } else {
        document.getElementById("output2").innerText = "Successfull!";
    };
};






function palindromeChecker() {
    let str = String(document.getElementById("string").value);
    let str2 = "";
    for (i = str.length - 1; i >= 0; i--) {
        str2 += str[i];
    };
    if (str == "") {
        document.getElementById("palinDrome").innerText = "Enter a valid input!";
    } else if (str == str2) {
        document.getElementById("palinDrome").innerText = "This string is palindrome string!";
    } else {
        document.getElementById("palinDrome").innerText = "This string is not a palindrome string!";
    };
};






function secretCodeGenerator() {
    let code = document.getElementById("code").value;
    let str = "";
    // if(code.includes("a"||"e"||"i"||"o"||"u"||"A"||"E"||"I"||"O"||"U")){
    for (i = 0; i < code.length; i++) {
        if (code.toLowerCase()[i] == "a" || code.toLowerCase()[i] == "e" || code.toLowerCase()[i] == "i" || code.toLowerCase()[i] == "o" || code.toLowerCase()[i] == "u") {
            str += "*";
        } else {
            str += code[i];
        };
    };
    document.getElementById("SecretCode").innerText = str;
    // }else{
    //     document.getElementById("SecretCode").innerText=code;
    // }
};



function wordCounter() {
    let para = document.getElementById("para").value;
    para = para.trim();
    let arr = para.split(" ");
    document.getElementById("totalWords").innerText = `Total words = ${arr.length}`;
};



function phoneNumberFormatter() {
    let number = String(document.getElementById("teleNumber").value);
    number = number.trim();
    let newNum = "";
    if (number.length == 10) {
        //   for(i=0;i<=13;i++){
        //     if(i==0){
        //      newNum+="(";
        //     }else if(i==4){
        //         newNum+=")";
        //     }else if(1==5){
        //         newNum+=" ";
        //     }else if(i==9){

        //     }
        //   }
        newNum += "(" + number.slice(0, 3) + ") " + number.slice(3, 6) + "-" + number.slice(6);
        document.getElementById("output6").innerText = `Format number is ${newNum}`;

    } else {
        document.getElementById("output6").innerText = "Enter the valid number";
    };
};



function passCheck() {
    let userPass = document.getElementById("password").value;
    if (userPass.length < 8) {
        document.getElementById("output7").innerText = "Enter at least 8 charactors!.";
    } else if (!userPass.includes("@" || "#")) {
        document.getElementById("output7").innerText = "Must be includes @ or #";
    } else if (userPass == userPass.toLowerCase()) {
        document.getElementById("output7").innerText = "Use at least 1 uppercase";
    } else if (userPass.length > 15) {
        document.getElementById("output7").innerText = "Very strong password!";
    } else {
        document.getElementById("output7").innerText = "Good password!";
    };
};


function reverseEachWord() {
    let sentence = document.getElementById("sentence").value;
    sentence = sentence.trim();
    let arr = sentence.split(" ");
    let newStr = "";
    let word = "";
    for (i = 0; i < arr.length; i++) {
        word = arr[i];
        for (j = word.length - 1; j >= 0; j--) {
            newStr += word[j];
        };
        newStr += " ";
    };
    document.getElementById("reverseEW").innerText = newStr;
};


function isogram() {
    let userInput = document.getElementById("Isogram").value;
    let check = userInput.toLowerCase();
    let temp = "";
    if (check.includes(" ")) {
        document.getElementById("output9").innerText = `${userInput} is not a isogram.`;
    } else {
        for (i = 0; i < check.length; i++) {
            temp = check[i];
            for (j = 0; j < check.length; j++) {
                if (i == j) {
                    continue;
                } else if (temp == check[j]) {
                    document.getElementById("output9").innerText = `${userInput} is not a isogram.`;
                    break;
                } else {
                    document.getElementById("output9").innerText = `${userInput} is a isogram.`;
                };
            };
        };
    };
};




function cyclopsNumber() {
    let userInput = Number(document.getElementById("decimal").value);
    let num = userInput;
    let result = [];
    while (num >= 1) {
        result.push(num % 2);
        num = Math.floor(num / 2);
    };
    console.log(result);
    if (result.length % 2 == 0) {
        document.getElementById("output10").innerText = `${userInput} is not a cyclops number!`;
    } else {
        if (result[Math.floor(result.length / 2)] == 0) {
            document.getElementById("output10").innerText = `${userInput} is a cyclops number!`;
        } else {
            document.getElementById("output10").innerText = `${userInput} is not a cyclops number!`;
        };
    };
};




function removeExclamationMarks() {
    let userInput = document.getElementById("input11").value;
    userInput = userInput.trim();
    if (!userInput.includes("!")) {
        document.getElementById("output11").innerText = `${userInput} - ${userInput}`;
    } else {
        let result = "";
        for (i = 0; i < userInput.length; i++) {
            if (userInput[i] == "!") {
                result += "";
            } else {
                result += userInput[i];
            };
        };
        document.getElementById("output11").innerText = `${userInput} - ${result}`;
    };
};



function alternateCase() {
    let userInput = document.getElementById("input12").value;
    userInput = userInput.trim();
    let result = "";
    for (i = 0; i < userInput.length; i++) {
        if (userInput[i] == userInput[i].toLowerCase()) {
            result += userInput[i].toUpperCase();
        } else if (userInput[i] == userInput[i].toUpperCase()) {
            result += userInput[i].toLowerCase();
        };
        document.getElementById("output12").innerText = `${userInput} - ${result}`;
    };
};



function friends() {
    let userList = document.getElementById("friends").value;
    userList = userList.trim();
    userList = userList.split(",");
    let arr = [];
    for (i = 0; i < userList.length; i++) {
        if (userList[i].length == 4) {
            arr.push(userList[i]);
        };
    };
    document.getElementById("frdName").innerText = arr;
};


function encript() {
    let userInput = document.getElementById("input14").value;
    let letter = "";
    let result = "";
    const obj = {
        "G": "A", "D": "E", "R": "Y", "P": "O", "L": "U", "K": "I",
        "g": "a", "d": "e", "r": "y", "p": "o", "l": "u", "k": "i",
        "A": "G", "E": "D", "Y": "R", "O": "P", "U": "L", "I": "K",
        "a": "g", "e": "d", "y": "r", "o": "p", "u": "l", "i": "k"
    };
    for (let i = 0; i < userInput.length; i++) {
        letter = userInput[i];
            if(obj[letter]){
               result+= obj[letter];
            }else{
        result += letter;
        };
    };
    document.getElementById("output14").innerText = result;
    // console.log(object.a);
};




function reverseTrain() {
    let userInput =document.getElementById("input15").value;
    let result = "";
    let times=userInput.length;
    for (let i = 0; i < userInput.length; i++) {
        for (let j = times-1; j >= 0; j--) {
            result += userInput[j];
        };
        result += ", ";
        times--;
    };
    document.getElementById("reve").innerText = result;

};








