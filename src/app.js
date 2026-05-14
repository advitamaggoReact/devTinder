const express= require("express")

const app=express();

app.use("/",(req, res)=>{
    res.send("Server is saying Hi!!!!")
})

app.use("/test",(req, res)=>{
    res.send("Server is testing the code!!!!")
})

app.use("/hello",(req, res)=>{
    res.send("Hello hello!!!")
})


app.listen(7777, ()=>{
    console.log("Server is listening at 7777")
});