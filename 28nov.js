const express = require('express')
const app = express()

app.get("/", (req, res) => {

    res.send('Hlo')

})
app.get("/Home", (req, res) => {

    res.send('this is home page')

})
app.get("/About", (req, res) => {

    res.send('this is about page')

})
app.get("/Setting", (req, res) => {

    // res.send('this is setting page')
    res.json({

        name:'karan',
        age : 21,
        address : "palampur"
        
    })

})



app.listen(8009)