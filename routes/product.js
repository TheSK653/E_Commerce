const mongoose=require("mongoose");
const express=require("express");
const  router=express.Router();
const Product = require("../models/Product");
const Review = require("../models/Review");

//show product
router.get("/products",async(req,res)=>{
    let product = await Product.find();
    res.render("products/index",{product})
})



//new form 
router.get('/products/new',(req,res)=>{
    res.render('products/new');
})

//add data
router.post('/products',async(req,res)=>{
    let {name,img,price,description}=req.body;
    await Product.create({name,img,price,description})
    res.redirect('products');
})

// /show
router.get("/products/:id",async(req,res)=>{
    let {id}=req.params;
    let foundProduct=await Product.findById(id).populate('reviews');
    res.render('products/show',{foundProduct})
})

//edit
router.get('/products/:id/edit',async(req,res)=>{
    let {id}=req.params;
    let foundProduct=await Product.findById(id);
    res.render('products/edit', {foundProduct})
})

router.patch('/products/:id',async(req,res)=>{
    let {id}=req.params;
    let {name,img,price,description}=req.body;
    await Product.findByIdAndUpdate(id,{name,img,price,description})
    res.redirect(`/products/${id}`);
})


//delete
router.delete('/products/:id',async(req,res)=>{
    let {id}=req.params;
    // const product=await Product.findById(id);
    // for(let review of product.reviews){
    //     await Review.findByIdAndDelete(review);
    // }
    await Product.findByIdAndDelete(id);
    res.redirect('/products');
})


module.exports=router;