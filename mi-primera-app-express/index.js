console.log("Mi primera app en express");
require('dotenv').config();
const express = require('express');
const products = require('./Data/products');
const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    next();
});

// endpoints
// http://localhost:3000/
app.get('/', (req, res) => {
    res.json({
        message: '¡Hola! Express funcionando',
        timestamp: new Date().toISOString(),
        status: 'success',
    })
});

// http://localhost:3000/products
app.get('/products', (req, res) => {
    res.json({
        message: 'Productos',
        timestamp: new Date().toISOString(),
        status: 'success',
        products: products
    });
});

app.get('/products/:id', (req, res)=> {
    const {id} = req.params;
    const product = products.find((product) => product.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Producto no encontrado',
            timestamp: new Date().toISOString(),
            status: 'error',
        });
    }
    res.status(200).json({
        message: 'Producto',
        timestamp: new Date().toISOString(),
        status: 'success',
        product: product
    });
});


app.post('/products', (req, res) => {
    const {name,price,category, stock, image} = req.body;
    const product = { id: (products.length + 1).toString(), name, price, category, stock, image };
    products.push(product);
    res.json({
        message: 'Producto creado',
        timestamp: new Date().toISOString(),
        status: 'success',
        product: product
    });
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});