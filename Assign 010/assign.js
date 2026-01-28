function rollNumber() {
    let userInput = document.getElementById("rollNum").value;
    userInput = userInput.trim();
    userInput = userInput.split(",");
    document.getElementById("output1").innerText = userInput[userInput.length - 1];
};


function firstAvailableSeat() {
    let seats = ["Booked", "Available", "Booked", "Available", "Booked"];
    let firstAvailable = seats.indexOf("Available");
    // for(i=0;i<seats.length;i++){
    //     if(seats[i]=="Available"){
    //          firstAvailable=i;
    //          break;
    //     };
    // };
    let secondAvilable = seats.lastIndexOf("Available");
    // for(i=seats.length;i>=0;i--){
    //     if(seats[i]=="Available"){
    //         secondAvilable=i;
    //         break;
    //     };
    // };
    document.getElementById("output2").innerText = `First Available : ${firstAvailable} \t Last Available: ${secondAvilable}`;
};



function findNeedle() {
    let userInput = document.getElementById("input3").value;
    userInput = userInput.trim();
    userInput = userInput.split(",");
    userInput.map(a => a.trim());
    let result = userInput.indexOf("needle");
    let output = result == -1 ? "Enter at least one input" : `Found the needle at position ${result}`;
    document.getElementById("output3").innerText = output;
};



function average() {
    let userInput = document.getElementById("input4").value;
    userInput = userInput.trim().split(",");
    let divider = userInput.length;
    let total = 0;
    for (i = 0; i < userInput.length; i++) {
        total = Number(userInput[i]) + total;
    };
    document.getElementById("output4").innerText = Math.floor(total / divider);
};


function positiveAndNegative() {
    let userInput = document.getElementById("input5").value;
    let check = userInput.trim().split(",").map(a => Number(a.trim()));
    let positiveCount = 0;
    let sumNegative = 0;
    if (userInput == "") {
        document.getElementById("output5").innerText = "[]";
    } else {
        for (i = 0; i < check.length; i++) {
            console.log(check[i]);
            if (check[i] < 0) {
                sumNegative += check[i];
            } else if (check[i] > 0) {
                positiveCount++;
            } else {

            }
        };
        document.getElementById("output5").innerText = `Count of positives : ${positiveCount}`;
        document.getElementById("output5a").innerText = `Sum of negatives : ${sumNegative}`;
    };
};



function nonConsecutiveNumber() {
    let userInput = document.getElementById("input6").value;
    let check = userInput.trim().split(",").map(a => Number(a.trim()));
    for (i = 0; i < check.length; i++) {
        if (check[i] != check[i + 1] - 1) {
            document.getElementById("output6").innerText = check[i + 1];
            break;
        };
    };
};


function addLength() {
    let userInput = document.getElementById("input7").value;
    let check = userInput.trim().split(",").map(a => a.trim());
    check = check.map(b => b += " " + b.length)
    document.getElementById("output7").innerText = check;

};



function SumOfDifferencesInArray() {
    let userInput = document.getElementById("input8").value;
    if (userInput.length == 1 || userInput== "") {
        document.getElementById("output8").innerText = "0";
    }else {
        let check = userInput.trim().split(",").map(a => Number(a.trim()));
        let arr = check.sort((a, b) => b - a);
        let result = 0;
        for (i = 0; i < arr.length - 1; i++) {
            result += arr[i] - arr[i + 1];
        };
        document.getElementById("output8").innerText = result;
    };
};














