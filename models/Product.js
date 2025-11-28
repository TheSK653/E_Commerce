const mongoose=require("mongoose");
const Review = require("./Review");
const ProductSchema=new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:true
    },
    img:{
        type:String,
        trim:true
        // ,
        // default:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2J_ra8gjLMEvvMuN5Zbp73pN5zSzVDsIi7Q&s"
    },
    price:{
        type:Number,
        min:0,
        required:true
    },
    description:{
        type:String,
        trim:true
    },
    reviews:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Review"
    }]
})

//ovberride delete to delete all reviews associated with the product
ProductSchema.post ('findOneAndDelete',async function(product){
    if(product.reviews.length>0){
        await Review.deleteMany({_id: {$in: product.reviews}})
    }
})


const Product=mongoose.model("Product",ProductSchema);
module.exports=Product;