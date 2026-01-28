let userName=prompt("Enter player name : ")
let computerOptions = ["rock", "paper", "scissors", "lizard", "spock"];
let userScore = 0;
let computerScore = 0;
let show=document.getElementById("player");
let show2=document.getElementById("computer");
function rock() {
    let userChoice = "rock";
    final(userChoice);
    show.innerHTML='<img src="a/vinoth/images/icon-rock.svg" alt="">';
}
function paper() {
    let userChoice = "paper";
    final(userChoice);
    show.innerHTML='<img src="a/vinoth/images/icon-paper.svg" alt="">';
}
function scissors() {
    let userChoice = "scissors";
    final(userChoice);
    show.innerHTML='<img src="a/vinoth/images/icon-scissors.svg" alt="">';
}
function lizard() {
    let userChoice = "lizard";
    final(userChoice);
    show.innerHTML='<img src="a/vinoth/images/icon-lizard.svg" alt="">';
}
function spock() {
    let userChoice = "spock";
    final(userChoice);
    show.innerHTML='<img src="a/vinoth/images/icon-spock.svg" alt="">';
};


function final(a) {
    let computerChoice = computerOptions[Math.floor(Math.random() * computerOptions.length)];
    // let computerChoice="rock";
    show2.innerHTML=`<img src="a/vinoth/images/icon-${computerChoice}.svg" alt="">`;
    console.log(computerChoice);
    if (computerChoice == a) {
        console.log("Draw");
        output.classList.remove("color");
        document.getElementById("output").innerText = "Draw!";
    } else if (a == "rock" && computerChoice == "scissors" || computerChoice == "lizard") {
        output.classList.remove("color");
        document.getElementById("output").innerText = `Point for ${userName}!`;
        console.log("You win!");
        userScore++;
        document.getElementById("userScore").innerText = userScore;
    } else if (a == "paper" && computerChoice == "rock" || computerChoice == "spock") {
        output.classList.remove("color");
        console.log("You win!");
        document.getElementById("output").innerText = `Point for ${userName}!`;
        userScore++;
        document.getElementById("userScore").innerText = userScore;
    } else if (a == "scissors" && computerChoice == "paper" || computerChoice == "lizard") {
        output.classList.remove("color");
        console.log("You win!");
        document.getElementById("output").innerText = `Point for ${userName}!`;
        userScore++;
        document.getElementById("userScore").innerText = userScore;
    } else if (a == "lizard" && computerChoice == "paper" || computerChoice == "spock") {
        output.classList.remove("color");
        console.log("You win!");
        document.getElementById("output").innerText = `Point for ${userName}!`;
        userScore++;
        document.getElementById("userScore").innerText = userScore;
    } else if (a == "spock" && computerChoice == "scissors" || computerChoice == "rock") {
        output.classList.remove("color");
        console.log("You win!");
        document.getElementById("output").innerText = `Point for ${userName}!`;
        userScore++;
        document.getElementById("userScore").innerText = userScore;
    } else {
        output.classList.remove("color");
        console.log("Computer win!");
        document.getElementById("output").innerText = "Point for computer!";
        computerScore++;
        document.getElementById("computerScore").innerText = computerScore;
    };
    if(userScore>=10){
        output.classList.remove("color");
        document.getElementById("output").innerText="You win!";
         userScore = 0;
        computerScore = 0;
    
    }else if(computerScore>=10){
        output.classList.remove("color");
        document.getElementById("output").innerText="Computer win!";
        userScore = 0;
        computerScore = 0;
    }
    setTimeout(remove,3000);
};


let remove = function(){
    document.getElementById("output").innerText = ".";
    output.classList.add("color");
};
