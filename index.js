import express from "express";
//create server 
const app = express();
const PORT = 5000;

//middleware อ่าน json จาก request body 
app.use(express.json())

// จำลองฐานข้อมูลในรูปแบบ Array
let products = [
  { id: 1, name: "Laptop", price: 29900 },
  { id: 2, name: "Smartphone", price: 15900 },
  { id: 3, name: "Tablet", price: 12900 },
];

// Routing 
app.get("/", (req, res)=>{
    res.status(200).send("Welcome to my first Restful API");
});

// get all products
app.get("/api/products", (req, res) => {
    return res.status(200).json(products);
});
// get product by id
app.get("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);
    const product = products.find(p => p.id === productId);
    if(!product) {
        return res.status(404).json({message:"Product not found"});
    }
    return res.status(200).json(product);
});
// create new product
app.post("/api/products", (req, res) => {
    const {name, price} = req.body;
    if(!name || !price){
        return res.status(400).json({message: "Name and price are require!"});
    }
    const newProduct = {
        id: products.length > 0 ? Math.max(...products.map((p) => p.id)) +1 : 1,
        name: name,
        price: Number(price),
    };
    products.push(newProduct);
    return res.status(201).json(newProduct);
});
// update product by id
app.put("/api/products/:id", (req, res) => {
    const { name, price } = req.body;
    const productId = Number(req.params.id);
    const productIndex = products.findIndex(p => p.id === productId);
    if(productIndex === -1){
        return res.status(404).json({ message: "Product not found" });
    }
    products[productIndex] = {
        id:productId,
        name: name || products[productIndex].name,
        price: Number(price) || products[productIndex].price,
    };
    return res.status(200).json(products[productIndex]);
});
// delete product by id
app.delete("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);
    const productIndex = products.findIndex((p) => p.id === productId);
    if (productIndex === -1) {
        return res.status(404).json({message: "Product not found" });
    }
    const deletedProduct = products.splice(productIndex, 1);
    return res.status(200).json({
        message: "Product deleted successfully",
        deletedProduct: deletedProduct[0],
    });
});

//ดักฟัง request
app.listen(PORT, ()=>{
    console.log(`Server running at http://localhost:${PORT}`)
})