let choices = document.querySelectorAll(".choices");
let userScore = document.querySelector("#user-score");
let computerScore = document.querySelector("#computer-score");
let msgDiv = document.querySelector("#result");

let user_score = 0;
let computer_score = 0;

let userChoice;
let compChoice;

const randomChoice = ()=>
{
    let arr = ["Stone","paper","scissors"];
    let randomIdx = Math.floor(Math.random()*3);
    return arr[randomIdx];
}

const showWinner = (userWIn ,compChoice,userChoice)=>
{
    if(userWIn ==true)
    {
        msgDiv.innerText = `You won ${userChoice} beats ${compChoice}`;
        user_score++;
        userScore.innerText = `${user_score}`;
        msgDiv.style.backgroundColor = "green";
    }
    else
    {
        msgDiv.innerText = `You lose ${compChoice} beats ${userChoice}`;
        computer_score++;
        computerScore.innerText = `${computer_score}`;
        msgDiv.style.backgroundColor = "red";
    }
}

const gameResult = (userChoice)=>
{
    compChoice = randomChoice();
    let userWIn;

    console.log(userChoice,compChoice);
    
    if(compChoice == userChoice)
    {
        msgDiv.innerText = "Game is draw .Try again";
        msgDiv.style.backgroundColor = "#F2F4F3";
        return;
    }
    else if(userChoice == "Stone")
    {
        if(compChoice == "paper")
        {
            userWIn = false;
        }
        else
        {
            userWIn = true;
        }
    }
    else if(userChoice == "paper")
    {
        if(compChoice == "Stone")
        {
            userWIn = true;
        }
        else
        {
            userWIn = false;
        }
    }
    else
    {
        if(compChoice == "paper")
        {
            userWIn = true;
        }
        else
        {
            userWIn = false;
        }
    }
    showWinner(userWIn,compChoice,userChoice);
}


choices.forEach((choice)=> 
{
    choice.addEventListener("click",()=>
    {
        console.log("Button is clicked");
        userChoice = choice.getAttribute("id")
        gameResult(userChoice);
    })
    
});