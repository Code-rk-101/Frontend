function vowel(x)
{
    let count=0;
    for(let el of x)
    {
        if(el==="a" || el==="e" || el==="i" || el==="o" || el==="u")
        {
            count++;
        }
    }
    return count;
}

const aVowel = (str)=>
{
    let count=0;
    for(let el of str)
    {
        if(el==="a" || el==="e" || el==="i" || el==="o" || el==="u")
        {
            count++;
        }
    }
    return count;
}


let no = vowel("aeoiu");
console.log(no);

no = aVowel("aeoiu");
console.log(no);

