// ===================1111111111111111111111===============>

function Methods(str){
    this.str=str;
}

let m=new Methods("vinoth");

Methods.prototype.redefIncludes=function(a){
for(let i=0;i<this.str.length;i++){
    if(this.str[i]!=a){
        return false;
    }
    return true;
};
};

Methods.prototype.redefCharAt=function(a){
    if(a==undefined||a>=this.str.length||a<0){
        return "";
    }else{
        return this.str[a];
    }
};

Methods.prototype.redefSlice=function(start,end){
if(start<0){
return ""
}else{
    let newStr="";
    if(end<0||end==this.str.length){
        end=this.str.length-1;
    }
    for(let i=start;i<=end;i++){
        newStr+=this.str[i];
    };
    return newStr;
}
}

Methods.prototype.redefTrim=function(){
    let start = 0;
    let end = this.str.length - 1;
    for (let i = 0; i < this.str.length; i++) {
        if (this.str[i] != " ") {
            start = i;
            break;
        };
    };
    for (let i = this.str.length - 1; i >= 0; i--) {
        if (this.str[i] !== " ") {
            end = i+1;
            break;
        };
    };
    return this.str.slice(start, end);
};

Methods.prototype.redefIndexOf=function(a){
for(let i=0;i<this.str.length;i++){
    if(this.str[i]==a){
        return i;
    }
}
return -1;
};

console.log("1.Redefine 5  methodes ");
console.log("\n \n  \nlet a = 'vinoth' ;")
console.log(`\n 1.redefIncludes(v) =======>  `+m.redefIncludes("v"));
console.log("\n 2.redefCharAt(2) =========>  "+m.redefCharAt(2));
console.log("\n 3.redefSlice(1,4)=========>  "+m.redefSlice(1,4));
console.log("\n 4.redefTrim('  vinoth      ') ========>  "+ m.redefTrim("  vinoth      "));
console.log("\n 5.redefIndexOf(t)  ==========>  "+ m.redefIndexOf("t"));



// ======================22222222222222222==========================>

Methods.prototype.vowelCount=function(a){
    let count=0;
    a=a.toLowerCase();
    for(let i=0;i<a.length;i++){
         if(a[i]=="a"||a[i]=="e"||a[i]=="i"||a[i]=="o"||a[i]=="u"){
            count++;
         }
    }
    return count;
}

Methods.prototype.removeSpaces=function(a){
    let newA="";
    for(let i=0;i<a.length;i++){
        if(a[i]==" "){
            newA+="";
        }else{
            newA+=a[i]
        };
    };
    return newA;
};

Methods.prototype.findMax=function(a){
    let max=-Infinity;
    for(let i=0;i<a.length;i++){
        if(a[i]>max){
            max=a[i];
        };
    };
    return max;
};

console.log("\n \n \n 2. 3 new methods");
console.log("\n 1.vowelCount('vinoth') ========> "+m.vowelCount("vinoth"));
console.log("\n 2.removeSpaces(' v  i n  o   t       h  ') =========>  "+m.removeSpaces("  v    i    o   n   t        h"));
console.log("\n 3.findMax([1,2,3,4,5,76,43,8,67,0]) ========>  "+m.findMax([1,2,3,4,5,76,43,8,67,0]));
// -----------------------33333333333333333333333333333------------------------>

function Vehicle(type, wheels) {
    this.type = type;
    this.wheels = wheels;
}
Vehicle.prototype.move = function () {
    console.log("The " + this.type + " with " + this.wheels + " wheels is moving.");
};
function Car(brand, model) {
    Vehicle.call(this, "Car", 4);
    this.brand = brand;
    this.model = model;
}

Car.prototype = Object.create(Vehicle.prototype);
Car.prototype.constructor = Car;

Car.prototype.drive = function () {
    console.log(`The ${this.brand} ${this.model} is being driven`);
}
function Bike(brand) {
    Vehicle.call(this, "Bike", 2);
    this.brand = brand;
}

Bike.prototype = Object.create(Vehicle.prototype);
Bike.prototype.constructor = Bike;

Bike.prototype.ride = function () {
    console.log(` Riding a ${this.brand} bike.`);
};

let car = new Car("BMW", "X7");
let bike = new Bike("HERO");
console.log(car, bike);
car.drive();
bike.ride();
car.move();
bike.move();




// ---------------------------444444444444--------------->

function Plant(type) {
    this.type= type;
}
Plant.prototype.grow = function () {
    console.log(`This is a ${this.name}.`);
}
function Flower(name, color) {
    Plant.call(this, "flower");
    this.name = name;
    this.color = color;
}
Flower.prototype=Object.create(Plant.prototype);
Flower.prototype.constructor=Flower;

Flower.prototype.bloom = function () {
    console.log(`This ${this.name} color is ${this.color}.`)
}
function Tree(name, height) {
    Plant.call(this, "tree")
    this.name = name;
    this.height = height;
}

Tree.prototype=Object.create(Plant.prototype);
Tree.prototype.constructor=Tree;

Tree.prototype.provideShade = function () {
    console.log(`This ${this.name} tree's height is ${this.height} feet.`)
}
let tree = new Tree("banyan", 200);
let flow = new Flower("rose", "red");
console.log(tree, flow);
tree.provideShade();
flow.bloom();
tree.grow();
flow.grow();