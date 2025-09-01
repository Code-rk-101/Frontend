let button = document.createElement("button");
button.innerText =  "Click me"

button.style.backgroundColor = "red";
button.style.color = "white";

let body = document.querySelector("body");
body.prepend(button);

// Q2-------------------------------------------------->

let p = document.querySelector("p");
// console.log(p.classList);

// p.setAttribute("class","text_style") 


p.classList.add("text_style");
console.log(p.classList);

