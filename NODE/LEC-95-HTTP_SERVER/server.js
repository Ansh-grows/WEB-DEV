import http from "node:http"

const server = http.createServer((req,res)=>{
    console.log("Hey there you are using http"); 
    console.log(req.method)
    console.log(req.method)
    console.log(req.headers)
    res.end("You had got the response from my server.")
})
server.listen(3000,()=>{
    console.log("Server running on port ",3000);
})
console.log(54);
console.log(45)