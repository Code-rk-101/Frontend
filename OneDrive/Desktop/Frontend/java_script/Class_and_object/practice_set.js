class user 
{
    constructor(name,email)
    {
        this.name = name;
        this.email = email;
    }

    viewData()
    {
        console.log(this.name,this.email);
    }
}

let s1 = new user("Ritik","Meetritik812@gmail.com");
let s2 = new user("Shubham","meetshu@gmail.com");

s1.viewData();
s2.viewData();