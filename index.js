require('dotenv').config()
const express=require('express')

const app=express();

const PORT=3000;

app.get('/',(req,res)=>{
    res.send('<h1>heyy guys</h1>')
})

app.get('/hello',(req,res)=>{
    res.send('<h1>hello</h1>')
})

app.listen(process.env.PORT,()=>{
    console.log(`listening on port ${PORT}`)
})