const express = require ('express')
const app = express()

app.use(express.json())

app.post('/login',(req,res)=>{
    const user = req.body.username;
    const pass = req.body.password;

    res.send(`walcome ${user} aapka login successful raha`)
})
app.listen(5002)