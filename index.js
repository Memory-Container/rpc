let choices = ["paper", "rock", "scissors"]
const weapons = {
   rock: {weakTo: 'paper', strongTo: 'scissors'},
   paper: {weakTo: 'scissors', strongTo: 'rock'},
   scissors: {weakTo: 'rock', strongTo: 'paper'}
}

let botChoice;
let resultContainer = document.getElementsByClassName("result")[0]
let result2 = document.getElementById("result")
let user = document.getElementById("user")
let bot = document.getElementById("bot")
let choicesContainer = document.getElementsByClassName("choicesContainer")[0]
function choose(myChoice) {
    botChoice = choices[Math.floor(Math.random() * 2)]
    let result
    if (myChoice == botChoice) {
        result = "Result: Tie"
    }
    if (weapons[myChoice].strongTo === botChoice) {
        result = "Result: You win"
    }

    if (weapons[myChoice].weakTo === botChoice) {
        result = "Result: Bot win"
    }
    user.textContent = format(myChoice)
    bot.textContent = format(botChoice)
    result2.textContent = result
    resultContainer.style.display = "flex"
    choicesContainer.style.display = "none"
}
function format(choices) {
    switch(choices) {
        case "paper":
            return "✋";
        case "rock":
            return  "👊";
        case "scissors":
            return "✌️" ;
    }
}
function reset() {
    resultContainer.style.display = "none"
    choicesContainer.style.display = "flex"
}