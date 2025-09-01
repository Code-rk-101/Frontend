let button = document.querySelector("button");
let body = document.querySelector("body");
let mode = "light";

button.addEventListener("click",()=>
{
    if(mode ==="light")
    {
        mode = "dark";
        body.classList.add("dark");
        body.classList.remove("light")
        button.innerText = "Light mode";
    }
    else
    {
        mode ="light";
        body.classList.add("light");
        body.classList.remove("dark");
        button.innerText = "Dark mode";
        }
}

)