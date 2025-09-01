const BASE_URL =
  "https://api.fxratesapi.com/latest?api_key=fxr_live_107bf0f28e4e9defb727eced897f3eba1a90";

let currencieSelect = document.querySelectorAll(".Currency-select");
let btn = document.querySelector(".submit-btn");
let input = document.querySelector(".input-box");

let currency1 = document.querySelector(".C1");
let currency2 = document.querySelector(".C2");
let msg = document.querySelector("#message-box");


let updateExchangeRate = async()=>
{
  let ammount = input.value;
  if(ammount <=0)
  {
    alert("please enter amount greater than 0")
  }

  let url = `${BASE_URL}/${currency1.value.toLowerCase()}/${currency2.value.toLowerCase()}`

  let response = await fetch(url);
  let data = await response.json();
  
  let rate1 = data.rates[currency1.value];
  let rate2 = data.rates[currency2.value];
  let finalAmount = (rate2/rate1)*ammount;
  
  msg.innerText = `1 ${currency1.value } = ${rate2/rate1} ${currency2.value} \n ${ammount} ${currency1.value} = ${finalAmount} ${currency2.value}`;
}

// for crerating the options in  select menu: 
for(let country in countryList)
{
  currencieSelect.forEach(currency=>
  {
    let option = document.createElement("option");
    option.value = country;
    option.textContent = country;
   
    if (currency.name === "Currency1" && country === "USD") 
    {
      option.selected = true;
    }
    if (currency.name === "Currency2" && country === "INR") 
    {
      option.selected = true;
    }

      currency.append(option);

      currency.addEventListener("click",(evt)=>
      {
        updateFlag(evt.target)
      });
  });
}

// changing the flag image according to the choosed preferenced :
const updateFlag = (change)=>
{
  let code = change.value;
  let countryCode = countryList[code];
  let flagLink = `https://flagsapi.com/${countryCode}/flat/64.png`

  let img = change.parentElement.querySelector("img");
  img.src = flagLink;
}

//converting the currency after clicking button
btn.addEventListener("click",(evt)=>
{
  updateExchangeRate();
});

window.addEventListener("load",()=>
{
  updateExchangeRate();
})