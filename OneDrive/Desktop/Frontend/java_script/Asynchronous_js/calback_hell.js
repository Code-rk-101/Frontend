function getId(id , nextId)
{
    setTimeout(()=>
    {
        
    },2000);
}


getId(1,()=>
{
    getId(2,()=>
    {
        getId(3,()=>
        {
            getId(4);
        });
    });
})