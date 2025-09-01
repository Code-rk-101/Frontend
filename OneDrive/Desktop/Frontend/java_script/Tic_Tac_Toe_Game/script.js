let btn = document.querySelectorAll(".box");
let reset_btn = document.querySelector("#reset-btn");
let new_btn = document.querySelector("#new-btn");
let msg = document.querySelector(".message");
let result = document.querySelector("#result");

let turnO = true;

const winPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const reset = ()=>
{
    turnO = true;
    msg.classList.add("hide");
    enableBtn();

}

const enableBtn = ()=>
{
    for(let box of btn)
    {
        box.innerText = "";
        box.disabled = false;
    }
}

const disbleBtn = ()=>
{
    for(let box of btn)
    {
        box.disabled = true;
    }
}

btn.forEach( (box)=>
{
    box.addEventListener("click",()=>
    {
        if(turnO)
        {
            box.innerHTML = "O";
            turnO = false;
        }
        else
        {
            box.innerHTML = "X";
            turnO = true;
        }
        box.disabled = true;

        checkwinner();
    });
});

const showWinner = (winner)=>
{
    result.innerText = `Conguratulations, Winner is ${winner}`;
    msg.classList.remove("hide");
    disbleBtn();
}
const checkwinner = ()=>
{
    for(let patten of winPattern)
    {
        let pos1 = btn[patten[0]].innerText;
        let pos2 = btn[patten[1]].innerText;
        let pos3 = btn[patten[2]].innerText;

        if(pos1 !="" && pos2 !="" && pos3 != "")
        {
            if(pos1 === pos2 && pos2 === pos3)
            { 
                showWinner(pos1);
            }
        }
    }
}

reset_btn.addEventListener("click",reset);
new_btn.addEventListener("click",reset);