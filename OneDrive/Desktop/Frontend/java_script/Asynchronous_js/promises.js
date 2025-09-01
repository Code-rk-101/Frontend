// let promise = new Promise((resolve,reject)=>
// {
//     setTimeout(()=>
//     {
//         console.log("Promise sent");
//         resolve("sucess");
        
//     },2000)
// })

function getData(id)
{   
    return new Promise((resolve,reject)=>
    {
        setTimeout(()=>
        {
            console.log(id);
            resolve("sucess");
        },2000)
    });
}

//promise chaining
console.log("fetching data1");
getData(2)
.then((res)=>
{
    console.log("fetching data2");
    return getData(3);
})
.then((res)=>
{
    console.log("fetching data3");
    getData(4);
});



