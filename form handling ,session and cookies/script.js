// from handling session and cookies

const express=require('express')
const app=express()

app.get('/',function(req,res){
    res.send("its daksh");
})

// we can put any data on frontend and when the frntend req to backend, the backendautomatically gets the data
//at each login we share a string , that will go to server after every next login....cookies
//this connection duration in which we r connected to server with that cookie ....called session
// this connection with cookie is called sessio and the cookie remains till we r login and that cookie will be there till we r logined 
//the point where we log out ..the cookie gets deleted

//the duration from login to logout is session

//when the data goes to server from frontend ...it goes in the form of "a type of blob..a stream ..not in plain from ..in a non understandable from"..holding everything every data 
//we need to convert that into readable form 

app.use(express.json()) //this line work for this for json data
app.use(express.urlencoded({extended:true})) //this help to read url data
