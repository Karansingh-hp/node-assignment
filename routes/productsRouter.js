const express = require('express')
const router = express.Router()




router.get('/productdetails',(req,res)=>{
    res.send('details of all products')
})

router.get('/productsetting',(req,res)=>{
    res.send('setting page of product')
})

module.exports=router