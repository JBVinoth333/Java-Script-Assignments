let patNum = Number(prompt("Enter the number for create a patterns : "));


function SquareHollowPattern(num) {
    console.log("Square hollow pattern");
    let a1 = "";
    let b1 = "\t";
    for (let i = 1; i <= num; i++) {
        for (let j = 1; j <= num; j++) {
            // if(j==0)
            if (i == 1) {
                a1 += `*${b1}`;
            }
            else if (i == num) {
                a1 += `*${b1}`;
            }
            else if (j == 1 || j == num) {
                a1 += `*${b1}`;
            }
            else {
                a1 += b1;
            }


        }
        a1 += "\n" + "\n";
    };
    return (a1);
}






function triangular(num) {
    console.log("Number triangular");
    let a2 = "";
    let b2 = " ";
    for (i = 1; i <= num; i++) {
        for (g = 1; g <= num - i; g++) {
            a2 += b2;
        }
        for (j = 1; j <= i; j++) {
            a2 += i + b2;
        }
        a2 += "\n"
    }

    return (a2);
}







function increasePyramid(num) {
    console.log("Increasing pyramid");
    let a3 = "";
    let b3 = " ";
    for (i = 1; i <= num; i++) {
        for (j = 1; j <= i; j++) {
            a3 += j + b3;
        };
        a3 += "\n";
    }
    return (a3);
}






function increaseReversePyramid(num) {
    console.log("Increasing Reverse pyramid");
    let a4 = "";
    let b4 = " ";
    for (i = num; i >= 1; i--) {
        for (j = 1; j <= i; j++) {
            a4 += j + b4;
        };
        a4 += "\n";
    }
    return (a4);
}








function NumberChangingPyramid(num) {
    console.log("Number Changing Pyramid");
    let a5 = "";
    let b5 = " ";
    let count = 1;
    for (i = 1; i <= num; i++) {
        for (j = 1; j <= i; j++) {
            a5 += count + b5;
            count += 1;
        };
        a5 += "\n";
    }

    return (a5);
}




function ZeroOneTriangle(num) {
    console.log("Zero One Triangle");
    let a6 = "";
    let b6 = " ";
    let count = 1;
    for (i = 1; i <= num; i++) {
        for (j = 1; j <= i; j++) {

            if ((count % 2) == 0) {
                a6 += 0 + b6;
            }
            else if ((count % 2) == 1) {
                a6 += 1 + b6;
            }
            count += 1;
        };
        a6 += "\n";
    }

    return (a6);
}





function palindrome(num) {
    console.log("Palindrome Triangular");
    let a7 = "";
    let b7 = "\t";
    for (i = 1; i <= num; i++) {
        for (g = 1; g <= num - i; g++) {
            a7 += b7;
        }
        //    for (j=1;j<=i;j++){
        //     a7 += i+b7;
        //    }
        for (j = i; j >= 1; j--) {
            a7 += j + b7;
        }
        for (j = 2; j <= i; j++) {
            a7 += j + b7;
        }
        a7 += "\n"
    }

    return (a7);
}





function RhombusPattern(num) {
    console.log("Rhombus Pattern");
    let a8 = "";
    let b8 = "\t";
    for (i = 0; i <= num; i++) {
        for (g = 1; g <= i; g++) {
            a8 += b8;
        }
        for (j = 1; j <= num; j++) {
            a8 += `*${b8}`;
        }
        a8 += "\n";
    }
    return (a8);
}




function diamondPattern(num) {
    console.log("Diamond Pattern");
    let a9 = "";
    let b9 = "\t";
    for (i = 1; i <= num; i++) {
        for (g = 1; g <= num - i; g++) {
            a9 += b9;
        }
        for (j = 1; j <= i; j++) {
            a9 += `*${b9}${b9}`;
        }
        a9 += "\n";
    }
    for (i = 1; i <= num; i++) {
        for (g = 1; g <= i; g++) {
            a9 += b9;
        }
        for (j = num - 1; j >= i; j--) {
            a9 += `*${b9}${b9}`;
        }
        a9 += "\n";
    }
    return (a9);
}





function butterfly(num) {
    console.log("butterfly");
    let a10 = "";
    let b10 = " ";
    for (i = 1; i <= num-1; i++) {
        for (j = 1; j <= i; j++) {
            a10 += `*${b10}`;
        }
        for (j = 1; j <= 2 * (num - i); j++) {
            a10 += b10 + b10;
        }
        for (j = 1; j <= i; j++) {
            a10 += `*${b10}`;
        }
        a10 += "\n";
    }
    for (i = num; i >= 1; i--) {
        for (j = 1; j <= i; j++) {
            a10 += `*${b10}`;
        }
        for (j = 1; j <= 2 * (num - i); j++) {
            a10 += b10 + b10;
        }
        for (j = 1; j <= i; j++) {
            a10 += `*${b10}`;
        }
        a10 += "\n";
    }

    return (a10);
}





function squareFillPattern(num) {
    console.log("Square Fill pattern");
    let a11 = "";
    let b11 = "\t";
    for (let i = 0; i <= num; i++) {
        for (let j = 0; j <= num; j++) {
            a11 += `*${b11}`;
        }
        a11 += "\n";
    };
    return (a11);
}






function rightHalfPattern(num) {
    console.log("Right half pyramid");
    let a12 = "";
    let b12 = "\t";
    for (let i = 0; i < num; i++) {
        for (let j = 0; j <= i; j++) {
            a12 += `*${b12}`;
        }
        a12 += "\n";
    }
    return (a12);
}



function reverseRHalfPyramid(num) {
    console.log("Reverse right half pyramid");
    let a13 = "";
    let b13 = "\t";
    for (let i = num; i >= 0; i--) {
        for (let j = 0; j <= i; j++) {
            a13 += `*${b13}`;
        }
        a13 += "\n";
    }
    return (a13);
}






function leftHalfPyramid(num) {
    console.log("Left half pyramid");
    let a14 = "";
    let b14 = "\t";
    for (let i = 0; i < num; i++) {
        for (g = 1; g <= num - i; g++) {
            a14 += b14;
        }
        for (let j = 0; j <= i; j++) {
            a14 += `*${b14}`;
        }
        a14 += "\n";
    }
    return (a14);
}








function reverseLHalfPyramid(num) {
    console.log("Left half pyramid");
    let a15 = "";
    let b15 = "\t";
    for (let i = num; i >= 0; i--) {
        for (g = 1; g <= num - i; g++) {
            a15 += b15;
        }
        for (let j = 0; j <= i; j++) {
            a15 += `*${b15}`;
        }
        a15 += "\n";
    }
    console.log(a15);
}





function Kpattern(num) {
    console.log("K pattern");
    let a16 = "";
    let b16 = "\t";
    for (let i = num; i >= 0; i--) {
        for (let j = 0; j <= i; j++) {
            a16 += `*${b16}`;
        }
        a16 += "\n";
    }
    for (let i = 0; i < num; i++) {
        for (let j = 0; j <= i; j++) {
            a16 += `*${b16}`;
        }
        a16 += "\n";
    }
    return (a16);
}







function triangleStarpattern(num) {
    console.log("Triangle star pattern");
    let a17 = "";
    let b17 = "\t";
    for (let i = 0; i < num; i++) {
        for (g = 1; g <= num - i; g++) {
            a17 += b17;
        }
        for (let j = 0; j <= i; j++) {
            a17 += `*${b17}${b17}`;
        }
        a17 += "\n";
    }
    return (a17);
}





function reverseNumberTriangle(num) {
    console.log("Reverse Number Triangle");
    let a18 = "";
    let b18 = "\t";
    for (i = 1; i <= num; i++) {
        for (g = num; g >= num - i; g--) {
            a18 += b18;
        }
        for (j = i; j <= num; j++) {
            a18 += j + b18 + b18;
        }
        a18 += "\n"
    }

    return (a18);
}




function mirrorTrianglePattern(num) {
    console.log("Mirror Image Triangle Pattern");
    let a19 = "";
    let b19 = "\t";
    for (i = 1; i <= num; i++) {
        for (g = num; g >= num - i; g--) {
            a19 += b19;
        }
        for (j = i; j <= num; j++) {
            a19 += j + b19 + b19;
        }
        a19 += "\n"
    }
    for (i = 1; i <= num; i++) {
        for (g = i; g <= num; g++) {
            a19 += b19;
        }
        if (!((num - i) == 0)) {
            for (j = num - i; j <= num; j++) {
                a19 += j + b19 + b19;
            }
        }
        a19 += "\n"
    }
    return (a19);
}





function hollowTriangle(num) {
    console.log("Hollow Triangle pattern");
    let a20 = "";
    let b20 = "\t";
    for (let i = 1; i <= num; i++) {
        for (g = 1; g <= num - i; g++) {
            a20 += b20;
        }
        for (let j = 1; j <= i; j++) {
            if (i == num) {
                a20 += `*${b20}${b20}`;
            }
            else if (j == 1 || j == i) {
                a20 += `*${b20}${b20}`;
            }
            else {
                a20 += `${b20}${b20}`;
            }

        }
        a20 += "\n";
    }
    return (a20);
}





function hollowReverseTriangle(num) {
    console.log("Hollow Reverse Triangle pattern");
    let a21 = "";
    let b21 = "\t";
    for (let i = num; i >= 1; i--) {
        for (g = 1; g <= num - i; g++) {
            a21 += b21;
        }
        for (let j = 1; j <= i; j++) {
            if (i == num) {
                a21 += `*${b21}${b21}`;
            }
            else if (j == 1 || j == i) {
                a21 += `*${b21}${b21}`;
            }
            else {
                a21 += `${b21}${b21}`;
            }

        }
        a21 += "\n";
    }
    return (a21);
}


function hollowDiamondPattern(num) {
    console.log("Hollow Diamond Pyramid");
    let a = "";
    let b = "\t";
    for (let i = 1; i <= num; i++) {
        for (g = 1; g <= num - i; g++) {
            a += b;
        }
        for (let j = 1; j <= i; j++) {
            // if(i==num){
            //          a += `*${b}${b}`;
            // }
            if (j == 1 || j == i) {
                a += `*${b}${b}`;
            }
            else {
                a += `${b}${b}`;
            }

        }
        a += "\n";
    }
    for (let i = num - 1; i >= 1; i--) {
        for (g = 1; g <= num - i; g++) {
            a += b;
        }
        for (let j = 1; j <= i; j++) {
            // if(i==num){
            //          a += `*${b}${b}`;
            // }
            if (j == 1 || j == i) {
                a += `*${b}${b}`;
            }
            else {
                a += `${b}${b}`;
            }

        }
        a += "\n";
    }
    return (a);
}





function hollowHourclassPattern(num) {
    console.log("Hollow Hourclass Pattern");
    let a = "";
    let b = "\t";
    for (let i = num; i >= 1; i--) {
        for (g = 1; g <= num - i; g++) {
            a += b;
        }
        for (let j = 1; j <= i; j++) {
            if (i == num) {
                a += `*${b}${b}`;
            }
            else if (j == 1 || j == i) {
                a += `*${b}${b}`;
            }
            else {
                a += `${b}${b}`;
            }

        }
        a += "\n";
    }
    for (let i = 1; i <= num; i++) {
        for (g = 1; g <= num - i; g++) {
            a += b;
        }
        for (let j = 1; j <= i; j++) {
            if (i == num) {
                a += `*${b}${b}`;
            }
            else if (j == 1 || j == i) {
                a += `*${b}${b}`;
            }
            else {
                a += `${b}${b}`;
            }

        }
        a += "\n";
    }
    return (a);
}



function fact(num) {
    let y = 1;
    for (x = 1; x <= num; x++) {
        y *= x
    }
    return (y);
}
console.log(fact(4))

function pascalTriangle(num) {
    console.log("Pascal's Triangle");
    let a = "";
    let b = " ";
    for (i = 0; i < num; i++) {
        for (g = 1; g <= num - i; g++) {
            a += b;
        }
        for (j = 0; j <= i; j++) {
            a += fact(i) / (fact(j) * fact(i - j)) + " ";
        }
        a += "\n"
    }

    return (a);
}



function rightPascalTriangle(num) {
    console.log("Right Pascal's Triangle");
    let a = "";
    let b = " ";
    for (let i = 1; i <= num; i++) {
        for (let j = 1; j <= i; j++) {
            a += "*" + b;
        }
        a += "\n"
    }

    for (let i = num - 1; i >= 1; i--) {
        for (let j = 0; j < i; j++) {
            a += "*" + b;
        }
        a += "\n"
    }
    return (a);
}






function init(patNum) {
    console.log(SquareHollowPattern(patNum));
    console.log(triangular(patNum));
    console.log(increasePyramid(patNum));
    console.log(increaseReversePyramid(patNum));
    console.log(NumberChangingPyramid(patNum));
    console.log(ZeroOneTriangle(patNum));
    console.log(palindrome(patNum));
    console.log(RhombusPattern(patNum));
    console.log(diamondPattern(patNum));
    console.log(butterfly(patNum));
    console.log(squareFillPattern(patNum));
    console.log(rightHalfPattern(patNum));
    console.log(reverseRHalfPyramid(patNum));
    console.log(leftHalfPyramid(patNum));
    console.log(reverseLHalfPyramid(patNum));
    console.log(Kpattern(patNum));
    console.log(triangleStarpattern(patNum));
    console.log(reverseNumberTriangle(patNum));
    console.log(mirrorTrianglePattern(patNum));
    console.log(hollowTriangle(patNum));
    console.log(hollowReverseTriangle(patNum));
    console.log(hollowDiamondPattern(patNum));
    console.log(hollowHourclassPattern(patNum));
    console.log(pascalTriangle(patNum));
    console.log(rightPascalTriangle(patNum));
}
init(patNum);




















