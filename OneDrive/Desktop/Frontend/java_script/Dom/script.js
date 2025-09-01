let h2 = document.querySelector("h2");
// console.log(h2);

h2.innerText = h2.innerText + "from apna college student";
let divs = document.querySelectorAll(".box");

let index = 1;
for(let el of divs)
{
    el.innerText = `New unique value ${index}`;
    index++;
}