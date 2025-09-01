let Data = "important data";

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
        console.log(Data);
        
    }
}

class admin extends user
{
    constructor(name,email)
    {
        super(name,email);
    }

    editData ()
    {
        Data = "data changed";
        console.log(Data);
        
    }
}

let s1 = new user("Ritik","Meetritik812@gmail.com");
let s2 = new user("Shubham","meetshu@gmail.com");

s1.viewData();
s2.viewData();

let techer = new admin("Teacher","Meetteacher@gmail.com");
techer.editData();
