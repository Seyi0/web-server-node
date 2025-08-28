//the address connected is localhost3000
// default ip is 127.0.0.1:5000
const express = require ('express')
const app = express()
const PORT = 5000

// http verbs and route

app.get('/', (req,res)=>{
    // endpoint sample
    console.log('created my first endpoint', req.method);
    res.sendStatus(201)   
})

app.get('/dashboard', (req,res)=>{
    console.log('dashboard successfully created!', req.method)
    res.send("gradually!")
})

app.listen(PORT, ()=>{
    console.log(`Server has stared on: ${PORT}`);
    
})