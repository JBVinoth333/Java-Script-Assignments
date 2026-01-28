let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let btn4 = document.getElementById("btn4");
let btn5 = document.getElementById("btn5");
let btn6 = document.getElementById("btn6");
let btn7 = document.getElementById("btn7");
let btn8 = document.getElementById("btn8");
let btn9 = document.getElementById("btn9");
let btn10 = document.getElementById("btn10");
let btn11 = document.getElementById("btn11");
let btn12 = document.getElementById("btn12");

btn1.addEventListener("click", indicOfTwo);
btn2.addEventListener("click", ransomNote);
btn3.addEventListener("click", atLeastTwice);
btn4.addEventListener("click", intersection);
btn5.addEventListener("click", howManyPairsOfSocks);
btn6.addEventListener("click", jewelsStones);
btn7.addEventListener("click", checkDifference);
btn8.addEventListener("click", checkDisjoint);
btn9.addEventListener("click", findDistinct);
btn10.addEventListener("click", ifEqual);
btn11.addEventListener("click", equalTok);
btn12.addEventListener("click", mostFrequently);

function indicOfTwo() {
    let input = document.getElementById("input1").value.split(",").map((a) => Number(a));
    let target = Number(document.getElementById("input1A").value);
    let map = new Map();
    for (let i = 0; i < input.length; i++) {
        map.set(i, input[i]);
    };
    let a;
    let b;
    let cur = 0;
    for (let j = 0; j < map.size; j++) {
        cur = map.get(j);
        for (let i = 0; i < map.size; i++) {
            if (i == j) {
                continue;
            } else {
                if ((cur + map.get(i)) == target) {
                    a = i;
                    b = j;
                }
            }

        }
    }
    document.getElementById("output").innerText = "[" + a + "," + b + "]";
};

function ransomNote() {
    let ransom = document.getElementById("input2").value.split("");
    let magazine = document.getElementById("input2A").value.split("");
    let mapRansom = new Map();
    let mapMagazine = new Map();
    for (let i = 0; i < ransom.length; i++) {
        mapRansom.set(i, ransom[i]);
    }
    for (let i = 0; i < magazine.length; i++) {
        mapMagazine.set(magazine[i], magazine[i]);
    };
    for (let i = 0; i < mapRansom.size; i++) {
        if (mapMagazine.has(mapRansom.get(i))) {
            mapMagazine.delete(mapRansom.get(i));
        } else {
            document.getElementById("output2").innerText = "false";
            return;
        };
    };
    document.getElementById("output2").innerText = "true";
};


function atLeastTwice() {
    let input = document.getElementById("input3").value.split(",");
    let result = [...new Set(input)];
    document.getElementById("output3").innerText = input.length == result.length;
};

function intersection() {
    let input4 = document.getElementById("input4").value.split(",").map((a) => Number(a));
    let input4A = document.getElementById("input4A").value.split(",").map((a) => Number(a));
    let map = new Map();
    let map2 = new Map();
    for (let i = 0; i < input4.length; i++) {
        map.set(i, input4[i]);
    };
    for (let i = 0; i < input4A.length; i++) {
        map2.set(input4A[i], input4A[i]);
    };
    let arr = [];
    for (let i = 0; i < map.size; i++) {
        if (map2.has(map.get(i))) {
            arr.push(map.get(i));
        };
    };
    console.log(arr);
    let final = [...new Set(arr)];
    document.getElementById("output4").innerText = JSON.stringify(final);
};

function howManyPairsOfSocks() {
    let input = document.getElementById("input5").value.split(",").map(x => x.trim());
    let map = new Map();
    let count = 0;
    for (let sock of input) {
        map.set(sock, (map.get(sock) || 0) + 1);
    };
    for (let [sock, num] of map) {
        count += Math.floor(num / 2);
    };
    document.getElementById("output5").innerText = count;
};

function jewelsStones() {
    let jewels = document.getElementById("input6").value.split("");
    let stones = document.getElementById("input6A").value.split("");
    let map = new Map();
    let mapJewels = new Map();
    for (let i = 0; i < stones.length; i++) {
        map.set(i, stones[i]);
    };
    for (let i = 0; i < jewels.length; i++) {
        mapJewels.set(jewels[i], jewels[i]);
    };
    let count = 0;
    for (let i = 0; i < stones.length; i++) {
        if (mapJewels.has(map.get(i))) {
            count++;
        };
    };
    document.getElementById("output6").innerText = count;
};

function checkDifference() {
    let array = document.getElementById("input7").value.split(",").map(Number);
    let k = Number(document.getElementById("input7A").value);
    let map = new Map();

    for (let i = 0; i < array.length; i++) {
        if (map.has(array[i])) {
            if (i - map.get(array[i]) <= k) {
                document.getElementById("output7").innerText = "Yes";
                return;
            };
        };
        map.set(array[i], i);
    };
    document.getElementById("output7").innerText = "No";
};

function checkDisjoint() {
    let arr = document.getElementById("input8").value.split(",");
    let arr2 = document.getElementById("input8A").value.split(",");
    let map = new Map();
    let map2 = new Map();
    for (let i = 0; i < arr.length; i++) {
        map.set(i, arr[i]);
    };
    for (let i = 0; i < arr2.length; i++) {
        map2.set(arr2[i], arr2[i]);
    };
    for (let i = 0; i < map.size; i++) {
        if (map2.has(map.get(i))) {
            document.getElementById("output8").innerText = "false";
            return;
        };
    };
    document.getElementById("output8").innerText = "true";
};

function findDistinct() {
    let input = document.getElementById("input9").value.split(",");
    let newArr = [...new Set(input)];
    document.getElementById("output9").innerText = "New array " + newArr;
};

function ifEqual() {
    let arr1 = document.getElementById("input10").value.split(",");
    let arr2 = document.getElementById("input10A").value.split(",");
    if (arr1.length != arr2.length) {
        document.getElementById("output10").innerText = "Enter the same length in input!";
    } else {
        let map = new Map();
        let map2 = new Map();
        arr1 = arr1.sort((a, b) => a - b);
        arr2 = arr2.sort((a, b) => a - b);
        for (let i = 0; i < arr1.length; i++) {
            map.set(i, arr1[i]);
        };
        for (let i = 0; i < arr2.length; i++) {
            map2.set(i, arr2[i]);
        };
        for (let i = 0; i < map.size; i++) {
            if (map.get(i) == map2.get(i)) {
                continue;
            } else {
                document.getElementById("output10").innerText = "false";
                return;
            };
        };
        document.getElementById("output10").innerText = "true";
    };
};

function equalTok() {
    let input = document.getElementById("input11").value.split(",");
    let k = Number(document.getElementById("input11A").value);
    let map = new Map();
    let a;
    let arr = new Map();
    let count = 0;
    for (let i = 0; i < input.length; i++) {
        map.set(i, input[i]);
    };
    for (let i = 0; i < map.size; i++) {
        a = map.get(i);
        for (let j = 0; j < map.size; j++) {
            if (i == j) {
                continue;
            } else if (a - map.get(j) == k || map.get(j) - a == k) {
                arr.set(count, [a, map.get(j)]);
                count++;
            };
        };
    };
    let newArr = Array.from(arr.values());
    document.getElementById("output11").innerText = JSON.stringify([...new Set(newArr)]);
};

function mostFrequently() {
    let input = document.getElementById("input12").value.split(",").map(Number);
    let map = new Map();
    let count = 0;
    let fre;
    for (let i = 0; i < input.length; i++) {
        map.set(input[i], (map.get(input[i]) || 0) + 1);
        if (map.get(input[i]) > count) {
            count = map.get(input[i]);
            fre = input[i];
        } else if (map.get(input[i]) === count) {
            fre = Math.max(fre, input[i]);
        };
    };
    document.getElementById("output12").innerText = fre;
};
