const express = require('express')
const app = express()


// function testing (req,res,next){
//     console.log('middelware');
//     next()
// }
// app.use(testing)


app.use((req,res,next)=>{
    console.log('this is new middleware');
    next()
})

function login (req,res,next){
    console.log('route middleware');
    next()
}


app.get('/',(req,res)=>{
    res.send('bbvhdbsbv')
})

app.get('/login',login,(req,res)=>{
    res.send('this is mejncjnn')
})


app.listen(5003)