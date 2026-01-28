function binaryArrayToNumber() {
    let userInput = document.getElementById("input1").value;
    userInput = userInput.trim().split(",").map(b => (b).trim());
    // userInput=userInput.map(a=>a.trim());
    let ops = 0;
    for (i = 0; i < userInput.length; i++) {
        if (userInput[i] == 1 || userInput[i] == 0) {
            ops = 1;
        } else {
            document.getElementById("output1").innerText = "Enter valid input!";
            break;
        }
    };
    if (ops == 1) {
        let arr = [];
        let count = 0;
        for (i = userInput.length - 1; i >= 0; i--) {
            arr.push(userInput[i] * 2 ** count);
            count++;
        }
        let total = 0;
        for (i = 0; i < arr.length; i++) {
            total = total + arr[i];
        }
        document.getElementById("output1").innerText = total;
    };

};


function smash() {
    let userInput = document.getElementById("input2").value;
    userInput = userInput.trim().split(",").map(a => a.trim());
    let result = "";
    for (i = 0; i < userInput.length; i++) {
        result = result + " " + userInput[i];
    };
    document.getElementById("output2").innerText = result;
};





function countSheeps() {
    let userInput = document.getElementById("input3").value;
    userInput = userInput.trim().split(",").map(a => a.trim());
    let present = 0;
    for (i = 0; i < userInput.length; i++) {
        if (userInput[i] == "true") {
            present++;
        };
    };
    // console.log(userInput);
    document.getElementById("output3").innerText = present;
};


function count() {
    let userInput = document.getElementById("input4").value;
    let result={};
    for(let i=0;i<userInput.length;i++){
        let currentValue=userInput[i];
        if(currentValue in result){
            result[currentValue]++;
        }else{
            result[currentValue]=1;
        }
    }
    console.log(result);
    document.getElementById("output4").innerText=JSON.stringify(result);
}






function findMultiples() {
    let tableNumber = document.getElementById("input5").value;
    let limit = document.getElementById("input5a").value;
    if (tableNumber > 0 && limit >= tableNumber) {
        let arr = [];
        let result = 0;
        let i = 1;
        while (result < limit - 1) {
            result = tableNumber * i;
            if (result <= limit) {
                arr.push(result);
            }
            i++;
        };
        document.getElementById("output5").innerText = arr;
    } else {
        document.getElementById("output5").innerText = "Enter the valid input!"
    };
};




function capitalsIndex() {
    let userInput = document.getElementById("input6").value;
    let arr = [];
    for (i = 0; i < userInput.length; i++) {
        if (userInput[i] == userInput[i].toUpperCase()) {
            arr.push(i);
        };
    };
    document.getElementById("output6").innerText = arr;
};









function gooseFilter() {
    let solution = ["African", "Roman Tufted", "Toulouse", "Pilgrim", "Steinbacher"];
    let userInput = document.getElementById("input7").value;
    userInput = userInput.trim().split(",").map(a => a.trim());
    userInput = userInput.filter(a => !solution.includes(a));
    document.getElementById("output7").innerText = userInput;
};

function flattenAndSort() {
    let arr = [[3, 2, 1], [4, 6, 5], [], [9, 7, 8]];
    arr = arr.flat(1).sort((a, b) => a - b);
    document.getElementById("output8").innerText = arr;
};


function averageScore(){
let userInput=[{ "name" : "Alice","scores":[90,85,92]},
{"name":"Bob","scores":[75,80,85]}, {"name":"Charlie","scores":[90,95,85]},
{"name":"Jack","scores":[100,100,100]}];
// let arr=JSON.parse(userInput);
// let result =arr.length
let result=userInput.map(({name,scores})=>{
   return {name,average:scores.reduce((a,b)=>a+b,0)/scores.length};
}).filter(({average})=>average>90);
document.getElementById("output9").innerText=JSON.stringify(result).replaceAll('"',"");
};





function flattenAndFilterStrings() {
    let ques1 = [1, 'hello', [2, 'world'], 'code'];
    let ques2 = [1, 2, [3, 4], 5];
    ques1 = ques1.flat(1);
    ques2 = ques2.flat(1);
    console.log(ques1, ques2);
    let arr = [];
    for (i = 0; i < ques1.length; i++) {
        if (typeof ques1[i] == "string") {
            arr.push(ques1[i].toUpperCase());
        };
    };
    // arr=arr.map(a => a.toUpperCase);
    let arr2 = [];
    for (i = 0; i < ques2.length; i++) {
        if (typeof ques2[i] == "string") {
            arr2.push(ques2[i]);
        }
    }
    console.log(arr, arr2);
    document.getElementById("output10").innerText = JSON.stringify(arr);
    document.getElementById("output10a").innerText = JSON.stringify(arr2);
};

