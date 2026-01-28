let btn1=document.getElementById("button1");
let btn2=document.getElementById("button2");
let btn3=document.getElementById("button3");
let btn4=document.getElementById("button4");
let btn5=document.getElementById("button5");
let btn6=document.getElementById("button6");
let btn7=document.getElementById("button7");
let btn8=document.getElementById("button8");
btn1.addEventListener("click",findTheRankList);
btn2.addEventListener("click",sortedBooks);
btn3.addEventListener("click",makeLatinSquare);
btn4.addEventListener("click",checkExam);
btn5.addEventListener("click",getAverage);
btn6.addEventListener("click",getBill);
btn7.addEventListener("click",rightToLeft);
btn8.addEventListener("click",removeItem);



let input1=[{"name":"aaa","marks":45}, {"name":"bbb","marks":78},{"name":"ccc","marks":32}, {"name":"aaa","marks":90}, {"name":"aaa","marks":56}];
document.getElementById("input1").value=JSON.stringify(input1);

function findTheRankList(){
    let input1=JSON.parse(document.getElementById("input1").value);
    let newArray=[];
    for(let i=0;i<input1.length;i++){
        newArray.push(input1[i].marks);
    };
    newArray=newArray.sort((a,b)=>b-a);
    console.log(newArray);
    let result=input1.map(({name,marks})=>{
        return {name:name,marks:marks,rank:(newArray.indexOf(marks)+1)};
    });
    document.getElementById("output1").innerText=JSON.stringify(result);
};



let input2=[301, 102, 205, 410]
document.getElementById("input2").value=JSON.stringify(input2);

function sortedBooks(){
let input=JSON.parse(document.getElementById("input2").value);
let newArray=input.toSorted((a,b)=>a-b);
document.getElementById("output2").innerText=`Original array = ${input}`;
document.getElementById("output2A").innerText=`New array = ${newArray}`;
};


function makeLatinSquare(){
    let input=Number(document.getElementById("input3").value);
    let output=document.getElementById("output3");
    if(input<1){
        return output.innerText="Enter the valid input!";
    }else if(input>0){
               let str = "";
        for (let i = 1; i <= input; i++) {
            let arrRow = [];
            for (let j = 1; j <= input; j++) {
                arrRow.push((i + j) % input);
            }
            str += arrRow.join(" ") + "\n";
        }
        document.getElementById("output3").innerText = str;
    
    }
}



let correctAns=["a", "a", "b", "b"] ;
let studentAns= ["a", "c", "b", "d"];
document.getElementById("input4").value=correctAns;
document.getElementById("input4a").value=studentAns;
function checkExam(){
      let array1=document.getElementById("input4").value;
      array1=array1.split(",");
      let array2=document.getElementById("input4a").value;
      array2=array2.split(",");
      let output=document.getElementById("output4");
      if(array1.length!=array2.length){
        return output.innerText="Enter the valid input";
      }else{
        let result=0;
        for(let i=0;i<array1.length;i++){
            if(array1[i]==array2[i]){
                result+=4;
            }else{
                result -=1;
            }
        }
      output.innerText=`Result = ${result}`;
      };
};



let sample5=[2,2,2,2];
document.getElementById("input5").value=sample5;
function getAverage(){
let marks=document.getElementById("input5").value;
marks=marks.split(",");
let avg=0;
for(let i=0;i<marks.length;i++){
    avg=avg+Number(marks[i]);
}
avg=Math.round(avg/marks.length);
document.getElementById("output5").innerText=`Average mark = ${avg}`;
};




class Item {
    constructor(name,quantity,price){
        this.name=name;
        this.quantity=quantity;
        this.price=price;
    }
} ;
let p1=new Item("Shampoo",20,2);
let p2=new Item ("PUMA shoe",5,500);
let p3=new Item ("Notebook",10,30);
let sample6=[p1,p2,p3];
// console.log(sample6);
document.getElementById("input6").value=JSON.stringify(sample6);
function getBill(){
    let input=document.getElementById("input6").value;
    input=JSON.parse(input);
    // console.log(input);
    let total=0;
    let count=1;
    bill=[];
    input.map((a)=>{
        total+=(a.price*a.quantity);
        bill.push(`\n ${count}. ${a.name} ${a.price} * ${a.quantity} = ${a.price*a.quantity}`);
        count++;
    });
    document.getElementById("output6").innerText=`Total bill \n ${bill} \n Total= ${total}` 
};



let sample7=JSON.stringify(["J","S"]);
document.getElementById("input7").value=sample7;
function rightToLeft(){
let input=JSON.parse(document.getElementById("input7").value);
let str="";
for(let i=input.length-1;i>=0;i--){
str+=input[i];
};
document.getElementById("output7").innerText=`${input} --> ${str}`
};


class OnlineItem {
    constructor(name,quantity){
        this.name=name;
        this.quantity=quantity;
    }
} ;
let oP1=new OnlineItem("Shampoo",0);
let oP2=new OnlineItem("Soap",5);
let oP3=new OnlineItem("Hat",0);
let oP4=new OnlineItem("Shoe",4);
let sample8=[oP1,oP2,oP3,oP4];
document.getElementById("input8").value=JSON.stringify(sample8);
function removeItem(){
let inputOrg=JSON.parse(document.getElementById("input8").value);
let newArr=[];
let newArr2=[];
inputOrg.map((a)=>{
    if(a.quantity==0){
        newArr.push(a);
    }else{
        newArr2.push(a);
    }
});
document.getElementById("output8").innerText=`Orginal list --> ${JSON.stringify(inputOrg)}\nRemoved items --> ${JSON.stringify(newArr)}\nNew list --> ${JSON.stringify(newArr2)}`;
}