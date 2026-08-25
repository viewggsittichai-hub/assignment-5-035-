const express = require("express");

const app = express();

const port = 3000;

const menu = [

    {
        "id": 1,
        "name": "Americano",
        "category": "Coffee",
        "price": 50
    },

    {
        "id": 2,
        "name": "Latte",
        "category": "Coffee",
        "price": 60
    },

    {
        "id": 3,
        "name": "Green Tea",
        "category": "Tea",
        "price": 45
    },

    {
        "id": 4,
        "name": "Cocoa",
        "category": "Non-Coffee",
        "price": 55
    }

];

//----------------------------------------------
// หน้าแรก
app.get("/", function(req, res) {

    res.send("Hello Coffee Shop");

});

//----------------------------------------------
// แสดงเมนูทั้งหมด / ค้นหาตามประเภท
// ตัวอย่าง:
// /menu
// /menu?category=Coffee

app.get("/menu", function(req, res) {

    const category = req.query.category;

    if (category) {

        const filtered = menu.filter(
            m => m.category.toLowerCase() === category.toLowerCase()
        );

        res.json(filtered);

    } else {

        res.json(menu);

    }

});

//----------------------------------------------
// ค้นหาเมนูตาม ID
// ตัวอย่าง:
// /menu/1

app.get("/menu/:id", function(req, res) {

    const menuid = parseInt(req.params.id);

    const item = menu.find(m => m.id === menuid);

    res.json(item);

});

//----------------------------------------------
// ค้นหาเมนูตามช่วงราคา
// ตัวอย่าง:
// /price?min=40&max=60

app.get("/price", function(req, res) {

    const min = Number(req.query.min);

    const max = Number(req.query.max);

    const filteredMenu = menu.filter(
        m => m.price >= min && m.price <= max
    );

    res.json(filteredMenu);

});

//----------------------------------------------
// เปิด Server

app.listen(port, function() {

    console.log("Server is Running.....");

});