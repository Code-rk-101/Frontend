let arr = ["delhi","mumbai","kolkata"];

arr.forEach((val)=>
{
    let count =0;
    for(let i=0;i<val.length;i++)
    {
        count++;
    }
    console.log(`${val} has ${count} letters`);
    
})