// Javascript Assignment 006


// 1------------->
function ques1() {
    let listLength = prompt("Enter the number of Numbers : ");
    let arr = [];
    for (i = 1; i <= listLength; i++) {
        arr.push(Number(prompt("Enter the values for number : ")));
    }
    console.log(arr);
    let result;
    function sum() {
        result = 0;
        for (s = 0; s < arr.length; s++) {
            result += arr[s];
            // console.log(result);
        }
        return result;
    }
    console.log(sum(...arr));
    document.getElementById("arr").innerText = arr;
    document.getElementById("tot").innerText = result;
    alert(`Total is ${sum(...arr)}`);
};



// 2------------>
function ques2() {
    let powerNum = prompt("Enter the number : ");
    let powersOf = 2;
    let result;
    let arr = [];
    for (i = 0; i <= powerNum; i++) {
        result = 0;
        result += (powersOf ** i);
        arr.push(result);
        console.log(result);
    }
    document.getElementById("powers").innerText = arr;
    return arr;
};




// 3------------->
function fizzbuzz() {
    let Num = Number(prompt("Enter the number : "));
    if (Num < 1) {
        alert("Enter the valid input!")
    } else {
        let result;
        let arr = [];
        for (i = 1; i <= Num; i++) {
            result = 0;
            if (((i % 3) == 0) && ((i % 5) == 0)) {
                result = "FIZZBUZZ"
            }
            else if((i % 3) == 0) {
                result = "FIZZ";
            } else if ((i % 5) == 0) {
                result = "BUZZ";
            }  
            else {
                result = i;
            }
            arr.push(result);
        };
        console.log(arr);
        document.getElementById("fbz").innerText = arr ;
    };

};
// console.log(fizzbuzz());





// 4--------->
function ques4() {
    let num = Number(prompt("Enter the number : "));
    let arr = [];
    for (i = 1; i <= 3; i++) {
        arr.push(num);
    };
    console.log(arr);
    document.getElementById("threenum").innerText = arr;
};
// console.log(ques4());






// 5------------>
function duble() {
    let num;
    let index = 1;
    let result;
    let arr = [];
    for (i = 1; i <= 3; i++) {
        num = Number(prompt(`Enter the number ${index}: `));
        result = (num * 2);
        arr.push(result);
        index++;
        console.log(result);
    }
    document.getElementById("double").innerText = arr;
};
// console.log(duble());




// 6---------->
function concatenate() {
    let list = "first";
    let index;
    let userInput;
    let arr = [];
    let arr2 = [];
    for (i = 1; i <= 2; i++) {
        let listLength = Number(prompt(`Enter the length of ${list} list : `));
        index = 1;
        for (j = 0; j < listLength; j++) {
            if (i == 1) {
                userInput = prompt(`Enter the ${index} value : `);
                index++;
                arr.push(userInput);
                console.log(userInput);
            } else {
                userInput = prompt(`Enter the ${index} value : `);
                index++;
                arr2.push(userInput);
                console.log(userInput);
            }
        }
        document.getElementById("list1").innerText = arr;
        arr.push(...arr2);
        list = "second";
    }

    document.getElementById("list2").innerText = arr2;
    document.getElementById("list").innerText = arr;
};
// console.log(concatenate());








// 7---------------->
function getOddIndices() {
    let arr = [];
    let value;
    for (i = 1; i <= 5; i++) {
        value = prompt(`Enter the ${i} value : `);
        arr.push(value);
    };
    let arr2 = [];
    for (j = 0; j < arr.length; j++) {
        if (j % 2 == 1) {
            arr2.push(arr[j]);
        }
    };
    document.getElementById("list7").innerText = arr;
    document.getElementById("oddList").innerText = arr2;
};
// console.log(getOddIndices());










// 8----------->
function reverseList() {
    let arr = [];
    let userInput;

    for (i = 1; i <=3; i++) {
        userInput = prompt(`Enter the ${i} value : `);
        arr.push(userInput);
    };
    let arr2=[];
    for(j=arr.length-1;j>=0;j--){
        arr2.push(arr[j]);
    }
    console.log(arr);
    document.getElementById("list8").innerText = arr;
    document.getElementById("reverseList").innerText = arr2;
};
// (function sdc(){

// // console.log(reverseList());
// })(2000);






// 9------------->
function ques9() {
    let arr = [];
    let userInput;
    for (i = 1; i <= 5; i++) {
        userInput = prompt(`Enter the ${i} value : `);
        arr.push(userInput);
    }
    userInput = Number(prompt("Enter the index number : "));
    alert(arr[userInput]);
    console.log(arr[userInput]);
    document.getElementById("userList").innerText = arr;
    document.getElementById("index9").innerText = userInput;
    document.getElementById("value9").innerText = arr[userInput - 1];
    return arr[userInput];
}
// console.log(ques9());







// 10------------->
function sumFirstTwo() {
    let arr = [];
    let userInput;
    for (i = 1; i <= 5; i++) {
        userInput = Number(prompt(`Enter the ${i} value : `));
        arr.push(userInput);
        function sum(a, b) {
            return a + b;
        };
    }
    document.getElementById("list10").innerText = arr;
    document.getElementById("sumFT").innerText = sum(arr[0], arr[1]);
};
// console.log(sumFirstTwo());







// 11-------------->
function addLists() {
    let arr = [];
    let arr2 = [];
    let arrLength = Number(prompt("Enter the length of list : "));
    let userInput;
    for (i = 1; i <= 2; i++) {
        for (j = 1; j <= arrLength; j++) {
            if (i == 1) {
                userInput = Number(prompt(`Enter the ${j} value in first array : `));
                arr.push(userInput);
            } else {
                userInput = Number(prompt(`Enter the ${j} value in second array : `));
                arr2.push(userInput);
            };
        }
    }
    function add() {
        let arr3 = [];
        for (i = 0; i < arrLength; i++) {
            userInput = arr[i] + arr2[i];
            arr3.push(userInput);
        };
        return (arr3);
    };
    document.getElementById("list1_11").innerText = arr;
    document.getElementById("list2_11").innerText = arr2;
   document.getElementById("addList").innerText = add();
};
// console.log(addLists());











function findSmallest() {
    let arr = [];
    let userInput;
    for (i = 1; i <= 4; i++) {
        userInput = Number(prompt(`Enter the ${i} value : `));
        arr.push(userInput);
    };
    function compare() {
        let small = arr[0];
        for (j = 1; j <= 3; j++) {
            if (arr[j] < small) {
                small = arr[j];
            };
        };
        return small;
    };
    document.getElementById("list12").innerText = arr;
   document.getElementById("small").innerText = compare();
};
// console.log(findSmallest());