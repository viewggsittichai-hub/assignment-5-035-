const express = require("express");
const app = express();
const port = 3000;

//----------------------------------------------
// menu
const menu = [
    {"id": "1", "name": "อเมริกาโน่", "price": 50},
    {"id": "2", "name": "ลาเต้", "price": 60},
    {"id": "3", "name": "คาปูชิโน่", "price": 65},
    {"id": "4", "name": "ชาเขียว", "price": 55},
    {"id": "5", "name": "โกโก้", "price": 60}
];

//----------------------------------------------
// Homework 1
app.get('/', (req, res) => {
    res.send("Welcome to Coffee Shop");
});

//----------------------------------------------
// Homework 2
app.get('/menu', (req, res) => {
    res.json(menu);
});

//----------------------------------------------
// Homework 3
app.get('/menu/:id', (req, res) => {

    const menuid = req.params.id;

    const drink = menu.find(m => m.id === menuid);

    res.json(drink);
});

//----------------------------------------------
// Homework 4
app.get('/price', (req, res) => {

    const quantity = Number(req.query.quantity);
    const price = Number(req.query.price);

    const result = quantity * price;

    res.json(result);
});

//----------------------------------------------
// Homework 5
app.get('/discount', (req, res) => {

    const total = Number(req.query.total);

    if (total >= 500) {

        const result = total * 0.90;

        res.json(result);

    } else {

        res.json(total);
    }
});

//----------------------------------------------
app.listen(port, () => {
    console.log("Server is running");
});
