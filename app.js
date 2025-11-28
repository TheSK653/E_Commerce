const express = require("express");
let app = express();
const path = require("path");
const mongoose = require("mongoose");
const seedDB=require("./seed");
const ejsMate=require('ejs-mate');
const methdOverride=require('method-override');
const productRoutes=require("./routes/product");
const reviewRoutes=require("./routes/review");


mongoose.connect('mongodb://127.0.0.1:27017/practice')
.then(()=>{
    console.log("database connected")
})
.catch((err)=>{
    console.log("error database");
    console.log(err)
})

app.engine('ejs',ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended:true}));

app.use(methdOverride('_method'));

// seeding database
// seedDB()



app.use(productRoutes);
app.use(reviewRoutes);



app.listen(8080, ()=>{
    console.log("Server Connected")
})