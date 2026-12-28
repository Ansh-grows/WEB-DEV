import products from "./products.json" with {type:'json'}
import express from "express"
const server = express()
server.use(express.json())
server.get("/",(req,res)=>{
    res.end(
        "<h1>HI</h1>"
    )
})
const employee = [{
    employee1:"Ansh",
    salary:"36lakh"
},
{employee2:"Aman",
    salary:"45lakh"
},
{employee3:"Anil",
    salary:"26lakh"
}]
server.get("/students/:id",(req,res)=>{
    console.log(req.params.id);
    if(employee[req.params.id]){
        res.send(employee[req.params.id]);
    }else{
        res.status(404)
        res.send({message:`Employee not found with id ${req.params.id}`})
    }
})
server.get("/products",(req,res)=>{
    console.log(req.query);
    const {name} = req.query;
    let result = [...products]
    if(name){
        result = result.filter((p)=>
            p.name.toLowerCase().includes(name.toLowerCase()),
        );
        return res.json(result)
    }else{
        res.json(products)
    }
})
server.post("/products",(req,res)=>{
    console.log(req.body);
    const {name,category,price} = req.body;
    let newId = products.length + 1;
    let newProduct = {
        id:newId,
        name,
        category,
        price
    }
    products.push(newProduct)
    res.status(201).json({
        data:newProduct,
        message: "Product created successfully",
    })
})
server.listen(5000,()=>{
    console.log("Server is running on the port ",5000)
})