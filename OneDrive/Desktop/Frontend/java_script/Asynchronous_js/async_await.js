function getData(id)
{
    return new Promise((resolve,reject)=>
    {
        setTimeout(()=>
        {
            console.log(id);
            resolve("sucess");

        },3000);
    })
}

(async function call()
{
    console.log("fetching data 1");
    await getData(1);
    console.log("fetching data 2");
    await getData(2);
    console.log("fetching data 3");
    await getData(3);
})();