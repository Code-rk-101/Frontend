let gameNum = 20;
let userNum = Number(prompt("Guess the number:"));


while(userNum != gameNum)
{
    if (userNum < gameNum) 
    {
        userNum = Number(prompt("Too low! Try again:"));
    } else {
        userNum = Number(prompt("Too high! Try again:"));
    }

}
console.log("well done you guess the right number");
