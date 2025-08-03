// const express=require('express')
// const app=express()

// app.get('/',function(req,res){
//     res.send("hello world")
// })

// app.listen(3000)

const express=require('express')
const app=express()

//routes banana

// app.get(Router,req handler) //req handler is a function

app.get('/',function(req,res){
    res.send("champion")
})

app.listen(3000);

//req -> middleware -> router -> server

app.use(function(req,res,next){  //middleware ..pehle ye chalega hamesha uske baad req jayegi route pe
console.log("middleware chla") //middleware ne req leli pr aage forward ni. kiya uske lite "nest use kro "
next()
}); 
app.use(function(req,res,next){  
console.log("middleware chla ek aur baar") 
next()
}); 