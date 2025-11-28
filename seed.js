const mongoose=require("mongoose");

const Product=require("./models/Product");


const products =[
    {
        name:"Samsung S24 fe",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6o8qx1kcrYVZWKfDQm5k2h6X-W3Yyevbt-A&s",
        price:35000,
        description:"Fan Edition"
    },
    {
        name:"Iphone 14 pro max",
        img:"https://m.media-amazon.com/images/I/71T5NVOgbpL._UF1000,1000_QL80_.jpg",
        price:14000,
        description:"Paisa nahi he tere pass"
    },
    {
        name:"Oneplus 11R",
        img:"https://m.media-amazon.com/images/I/617otfY20wL.jpg",
        price:45000,
        description:"Green line wala"
    },
    {
        name:"Redmagic tab 3",
        img:"https://eu.redmagic.gg/cdn/shop/files/redmagic-nova-tablet-back_2x_b8243da5-db03-47b0-8852-cfc687a3527a.png?v=1727328223&width=720",
        price:100000,
        description:"Gaming tablet"
    },
    {
        name:"JBL live 660NC",
        img:"https://m.media-amazon.com/images/I/61PgmOUPZ3L.jpg",
        price:10000,
        description:"Best sound quality"
    },
    {
        name: "Nokia 3310",
        img: "https://5.imimg.com/data5/HT/WN/MY-11165860/nokia-3310-refurbished-mobile.jpg",
        price: 3199,
        description: "Harder than diamond"
    }
]

async function seedDB(){
    await Product.insertMany(products);
    console.log("Database Seeded")
}

module.exports=seedDB;