const express = require('express')
require('dotenv').config()

const app = express()

app.get("/",(req,res)=>{
    res.send('Heloo shyam')

})
app.get("/bholu",(req,res)=>{
    res.send("<h1>wellcome sala bhehen ka shot</h1>")
})

app.get("/login",(req,res)=>{
    res.send("<h2>plzz login site</h2>")
})

app.listen(process.env.PORT,()=>{
    console.log(`lisaning on port `);
    
})