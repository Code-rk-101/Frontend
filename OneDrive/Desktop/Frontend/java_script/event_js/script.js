let button = document.querySelector("button");
// button.onclick = (e)=>
// {
//     console.log(e.type);
    
//     console.log("Submitted");
    
// }

// let div = document.querySelector("div");
// div.onmouseover = (e)=>
// {
//     console.log(e);
//     console.log("you are inside the div");
    
// }

let handler = (evt)=>
{
    console.log("Submitted");
    console.log(evt.clientX);
    console.log(evt.clientY);
}

button.addEventListener("click",handler);
button.removeEventListener("click",handler)