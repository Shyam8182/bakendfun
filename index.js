require('dotenv').config()
const express = require('express')



const app = express()

app.get("/",(req,res)=>{
    res.send('Heloo shyam')

})
app.get("/bholu",(req,res)=>{
    res.json({name:"bholu",age:20,},{name:"babu",age:20})
})

app.get("/babu",(req,res)=>{
    res.send("<h2> well come babu ram </h2>")
})

app.listen(process.env.PORT || 5000)