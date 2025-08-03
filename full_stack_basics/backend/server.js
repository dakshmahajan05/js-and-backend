import express from 'express'

const app=express()

// app.get('/',(req,res)=>{
//     res.send('server is ready ')
// })

//get a list of 5 jokes
app.get('/api/jokes',(req,res)=>{
    const joke=[
        {
            id:1,
            title:"A joke",
            content:"this is a joke"
        },
        {
              id:2,
            title:"Aother joke",
            content:"this is another joke"
        },
         {
              id:3,
            title:"third joke",
            content:"this is third joke"
        },
         {
              id:4,
            title:"fourth joke",
            content:"this is fourth joke"
        }
    ];
    res.send(joke);
})

const port=process.env.port || 3000;

app.listen(port,()=>{
    console.log(`listening on port ${port}`)
})
