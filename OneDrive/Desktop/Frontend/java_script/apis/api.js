const url = " https://restcountries.com/v3.1/independent?status=true";
let btn = document.querySelector("#btn");
let para = document.querySelector("#para");

btn.addEventListener("click", async () => 
    {
        console.log("fetching data1");
        let response = await fetch(url);
        console.log(response);
        let data = await response.json();
        let idx = Math.floor(Math.random() * 194);

        para.innerText = data[idx].name.official + " — " + data[idx].population;
        console.log("success");
    }
);