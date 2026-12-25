let scrR = document.getElementById("rock");
let srcP = document.getElementById("paper");
let srcS = document.getElementById("scissor");
let userScore = document.getElementById("yourScore");
let compScore = document.getElementById("compScore");
let displatedText = document.getElementsByClassName("Statement");
let choice = null;
let userZero = 0;
let compZero = 0;
const userWins = 
    (choice === "rock" && COMP === "scissor")||
    (choice === "paper" && COMP === "rock")||
    (choice === "scissor" && COMP === "paper");
function compChoice(){
    const choices = ["rock", "paper", "scissor"];
    let randomChoice = choices[Math.floor(Math.random() * 3)];
    return randomChoice;
}

scrR.addEventListener('click',() => {
    choice="rock";
    COMP = compChoice();
    if(choice == COMP){
        displatedText[0].textContent = "That's a draw.";
    }
    else if(COMP=="scissor"){
        userZero++;
        userScore.textContent = userZero;
        displatedText[0].textContent = "You win";
    }
    else{
        compZero++;
        compScore.textContent = compZero;
        displatedText[0].textContent = "You lose";
    }
    console.log(COMP);
});
srcP.addEventListener('click', () => {
    choice="paper";
    COMP = compChoice();
    if(choice == COMP){
        displatedText[0].textContent = "That's a draw.";
    }
    else if(COMP == "rock"){
        userZero++;
        userScore.textContent = userZero;
        displatedText[0].textContent = "You win";
    }
    else{
        compZero++;
        compScore.textContent = compZero;
        displatedText[0].textContent = "You lose";
    }
    console.log(COMP);
});
srcS.addEventListener('click',() => {
    choice="scissor";
    COMP = compChoice();
    if(choice == COMP){
        displatedText[0].textContent = "That's a draw.";
    }
    else if(COMP == "paper"){
        userZero++;
        userScore.textContent = userZero;
        displatedText[0].textContent = "You win";
    }
    else{
        compZero++;
        compScore.textContent = compZero;
        displatedText[0].textContent = "You lose";
    }
    console.log(COMP);
});

