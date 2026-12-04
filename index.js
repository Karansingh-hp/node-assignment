// const name =requires ("./26")


// let fs =requires('fs')

// fs.writeFileSync('karan.txt','hello guys my name is karan aujla ')



// const path = require('path');

// const result = path.basename('D:/node/index.js');

// console.log(result);





// const express = require ('express')
// const app = express ()

// app.get("/",(req,res) =>{

// res.send ('Hlo')


// })


// app.listen(8003)





const express = require('express')
const productRouter = require('./routes/productsRouter')


const app = express()



app.get('/',(req,res)=>{
    res.send('home page')
})
app.use('/products',productRouter)
app.listen(7000)