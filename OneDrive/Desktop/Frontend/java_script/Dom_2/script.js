// let div = document.querySelector("div");
// console.log(box);

// let id = div.getAttribute("id");
// console.log(id);

// let ul = document.querySelector("ul");
// console.dir(ul);

// ul.setAttribute("class","list")
// console.log(ul.getAttribute("class"));

// console.log( div.style);

// div.style.backgroundColor = "red";
// div.style.fontSize = "20px";
// div.innerText = "Hello"

// insert elements in html by css ------------------------------------->

let el = document.createElement("button");
el.innerText = "Submit";

let div = document.querySelector("div");
div.style.margin = "5px"
div.append(el);
div.prepend(el);
div.before(el);
div.after(el);

let para = document.querySelector("p");
para.remove(); 


let a = document.querySelector(".box");

// a.style.backgroundColor = "green";