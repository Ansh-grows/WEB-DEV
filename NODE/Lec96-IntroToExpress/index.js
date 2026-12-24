import express from "express"

const server = express();
server.get("/",(req,res)=>{
    res.send("Hello motherfucker what have you been doing ?")
})
server.get("/users",(req,res)=>{
    res.json({name:"nishant",age:24})
})
server.listen(8080,()=>{
    console.log("Your express server is running on port", 8080)
})