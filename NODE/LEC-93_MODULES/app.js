
import chat from "./chat.mjs"
import {hi} from "./chat.mjs"
import os from "node:os"
import fs from "node:fs"
import fsP from "node:fs/promises"

// const os = require("node:os");
// const fs = require("node:fs");
console.log(1);
fs.writeFileSync("a.txt","I am learning file handling");
console.log("2");
const dta = fs.readFileSync("a.txt","binary");
console.log(dta);
// the above part is synchronous one .

fs.writeFile("a.txt","I am learning file handling",(err)=>{
    if(err) return console.log(err)
    fs.readFile("a.txt","binary",(err,dt)=>{console.log(dt);});
    
    });
    

console.log("2");
//the above part is synchronous callback function .

// const fsP = require("node:fs/promises");
async function writeFile(params){
    try{
        await fsP.writeFile("a.txt","I am frustrated and very confused about my career that where would I be heading .",()=>{
            fsP.readFile("a.txt","binary",(err,dt)=>{console.log(dt);})
        })
    }catch(error){
        console.log(error);
    };
}
writeFile();

const books = 
    [{
        book1 : "Verity",
        price : "540",
        author : "Colleen Hoover"
    },
    {
        book2 : "Can we be stranagers again?",
        price: "200",
        author : "Kamala Das"
    }]
//the above part is promise based file handling .
async function writeJson(params){
    try{
        await fsP.writeFile("book.json",JSON.stringify(books,null,2))
    }catch(error){
        if(error) return console.log(error);
    }
}
writeJson();

async function readJson(params){
    try{
        const data = await fsP.readFile("book.json","utf-8");
        console.log(JSON.parse(data))
    }catch(error){
        if(error) return console.log(error);
    }
}
readJson();

console.log(os.arch());
console.log(os.uptime());

chat.chat();
chat.hi();
hi();