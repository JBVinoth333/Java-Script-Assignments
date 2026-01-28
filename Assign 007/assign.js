// Assignment007------------>
// 1----------->
function printEachChara() {
    let userInput = prompt("Enter the any word : ");
    let arr = [];
    for (i = 0; i < userInput.length; i++) {
        arr.push(userInput[i]);
    };
    document.getElementById("arr1").innerText = arr;
};


// 2---------->
function reverseStr() {
    let userInput = prompt("Enter the any word : ");
    let reverse = "";
    for (i = userInput.length - 1; i >= 0; i--) {
        reverse += userInput[i];
    };
    document.getElementById("arr2").innerText = reverse;
};


// 3------------->
function palindrome() {
    let userInput = prompt("Enter the any string : ");
    let arr = "";
    for (i = 0; i < userInput.length; i++) {
        arr += userInput[i];
    };
    let arr2 = "";
    for (i = userInput.length - 1; i >= 0; i--) {
        arr2 += userInput[i];
    };
    if (arr == arr2) {
        document.getElementById("palin").innerText = `${arr}=${arr2}`;
        document.getElementById("arr3").innerText = "palindrome String";
    } else {
        document.getElementById("palin").innerText = `${arr}≠${arr2}`;
        document.getElementById("arr3").innerText = "not a palindrome String";
    }


};



// 4-------------->
function instanceOfCheck() {
    let userInputa = prompt("Enter the length of array : ");
    let userInputb = "";
    let arr = [];
    for (i = 1; i <= userInputa; i++) {
        userInputb = prompt(`Enter the ${i} value :  `);
        arr.push(userInputb);
    };
    if (arr instanceof Array && arr instanceof Object) {
        document.getElementById("instanceCheck").innerText = "This array is instance of array and object";
    } else if (arr instanceof Array) {
        document.getElementById("instanceCheck").innerText = "This array is instance of array";
    } else if (arr instanceof Object) {
        document.getElementById("instanceCheck").innerText = "This array is instance of object";
    } else {
        document.getElementById("instanceCheck").innerText = "This array is not a instance of array and object.";
    };
};





// 5------------->
function greaterThanTen() {
    let userInputa = prompt("Enter the length of array : ");
    let arr = [];
    let userInputb = "";
    for (i = 1; i <= userInputa; i++) {
        userInputb = Number(prompt(`Enter the ${i} value : `));
        arr.push(userInputb);
    };
    let arr2 = [];
    for (j = 0; j < arr.length; j++) {
        if (arr[j] > 10) {
            arr2.push(arr[j]);
        }
    };
    document.getElementById("givenarray").innerText = arr;
    document.getElementById("gThanTen").innerText = arr2;
};





// 6------------->
function ascendingArray() {
    let userInputa = prompt("Enter the length of array : ");
    let arr = [];
    let userInputb;
    for (i = 1; i <= userInputa; i++) {
        userInputb = Number(prompt(`Enter the ${i} value : `));
        arr.push(userInputb);
    };
    document.getElementById("given6").innerText = arr;
    let compare = 0;
    i = 0;
    for (j = 0; j < arr.length; j++) {
        for (i = 0; i < arr.length; i++) {
            if (arr[j] < arr[i]) {
                compare = arr[j];
                arr[j] = arr[i];
                arr[i] = compare;
            }
        }
    }

    document.getElementById("ascending").innerText = arr;
};



// 7-------------->
function highScore() {
    let userInputa = prompt("Enter the number of players scores : ");
    let arr = [];
    let userInputb;
    let highScore = 0;
    const high = (a, b) => {
        if (a < b) {
            return b;
        } else {
            return a;
        }
    };
    for (i = 1; i <= userInputa; i++) {
        userInputb = Number(prompt(`Enter the ${i} score : `));
        highScore = high(highScore, userInputb);
        arr.push(userInputb);
    };
    document.getElementById("allScore").innerText = arr;
    document.getElementById("highest").innerText = highScore
        ;
};


// 8-------------->
function firstLinName() {
    let userInput = prompt("Enter the any name : ");
    document.getElementById("personName").innerText = userInput;
    document.getElementById("firstLName").innerText = userInput[0];
};



// 9---------->
function lengthOfWord() {
    let userInput = prompt("Enter the any name : ");
    const lengthFind = (name) => name.length;
    document.getElementById("givenName").innerText = userInput;
    document.getElementById("lengthName").innerText = lengthFind(userInput);
};



// 10--------->
function specify() {
    alert("Enter the any animal name in this animals.Thankyou!");
    let userInput = prompt("Enter the animal name : ");
    userInput=userInput.toLowerCase();
    console.log(userInput);
    if (userInput== ("dog" || "cat" || "cow" || "lion" || "tiger" || "monkey")) {
        document.getElementById("specify").innerText = "Mammal";
    } else if (userInput == ("chicken" || "eagle" || "sparrow" || "parrot")) {
        document.getElementById("specify").innerText = "Bird";
    } else if (userInput == ("shark" || "octobus" || "salmon" || "whale" || "dolphin")) {
        document.getElementById("specify").innerText = "Fish";
    } else {
        document.getElementById("specify").innerText = "unknown animals";
    };
}
