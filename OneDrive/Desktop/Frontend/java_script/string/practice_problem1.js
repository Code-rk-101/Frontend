let fullName = prompt("Enter your Name");

// let userName = "@"+ fullName + fullName.length;
// console.log("your user Name is : ",userName);
let i=0;
for(let val of fullName)
{
    if(val==" ")
    {
        console.log("Spaces are not allowed.");
        i=1;
    }
}

if(i===0)
{
    let userName = ` your user Name is : @${fullName}${fullName.length}`;
    console.log(userName);
}

