const express=require('express')
const app=express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get('/',function(req,res){
    res.render("index")
})
app.set('view engine','ejs')

const path=require('path')
app.use(express.static(path.join(__dirname, 'public')))

app.listen(3000,function(){
    console.log("server started")
})

//dynamic routes. ..... : makes a variable ..the part which is dynamic
app.get('/profile/:username',function(req,res){
    // req.params.username   //aisa kch bhi jiske aage : hai
    res.send(`welcome ${req.params.username} bhai`)
    
})
