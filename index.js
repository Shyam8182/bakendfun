require('dotenv').config()
const express = require('express')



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

app.listen(process.env.PORT || 5000)