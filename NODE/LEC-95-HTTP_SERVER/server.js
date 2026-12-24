import http from "node:http"

let shoes = {
    shoe1 : "NIKE",
    price : "500",
    warranty : "2 years"
}

const server = http.createServer((req,res)=>{
    console.log("Hey there you are using http"); 
    console.log(req.headers)
    console.log(req.method)
    let {url,method} = req
    if(url==='/'){
        res.end("<h1>You had got the response from my server.</h1>")
    }else if(url==='/shoes' && method==="GET"){
        res.setHeader("Content-type","application/json");
        res.end(JSON.stringify(shoes));
    }else if(url==='/shoes' && method==="POST"){
        req.on("data",(chunks)=>{
            console.log(chunks.toString(),JSON.parse(chunks.toString()))
        })
        res.end("shoes added")
    }else{
        res.end("<h1>NOT FOUND</h1>")
    }
    
})
server.listen(3000,()=>{
    console.log("Server running on port ",3000);
})
console.log(54);
console.log(45)