const express = require('express')
const app = express()



// function middleware(req,res,next){

// console.log('this is middle ware')
// next()


// }
// app.use(middleware)



app.use ((req,res,next)=>{

    console.log("this is middleware");
    next()
})

function home (req,res,next){
    console.log('this is home middleware');
    next()
}



app.get('/',(req,res) =>{
   
    res.send('hello everyone walcome to my side')
})
app.get('/home' ,home,(req,res) =>{
   
    res.send('home page')
})

app.listen(9000,()=>{
    console.log('server running')
})
