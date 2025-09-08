const express=require("express");
const app=express();

let port=8080;

app.listen(port,()=>
{
    console.log("port 8080  is currently on use");

});

app.set("view engine", "ejs");
app.get("/",(req,res)=>
{
    res.render("home.ejs");
});



app.get("/ig/:username",(req,res)=>{
    const followers=["ramya","vaarsha","vrshini","kavya"];
    let {username}=req.params;
    const instaData=require("./data.json");
    const data=instaData[username];
    res.render("instagram.ejs",{username,followers,data})
});