






//PART3



const express = require("express")
const mysql2 = require("mysql2/promise")
const {bootstrapDB , db} = require("./Database/db")
const app = express()
const port = 3000

bootstrapDB(app , port)

app.use(express.json())

app.get("/", (req, res, next) => {
    res.send("Home Page")
})

app.listen(port, () => {
    console.log(`server is running on port = ${port}`)
})

app.post("/auth/add/product", async (req, res, next) => {
    const { product_name, product_price, stock_quantity } = req.body

    const insertQuery = `
        INSERT INTO store 
        (product_name, product_price, stock_quantity)
        VALUES (?, ?, ?)
    `

    const [products] = await db.execute(insertQuery, [
        product_name,
        product_price,
        stock_quantity

    ])

    res.status(201).json({
        message: "done",
        products
    })
})

app.post("/auth/add/supplier", async (req, res, next) => {
    const { supplier_name, contact_number } = req.body

    const insertQuery = `
        INSERT INTO supplier 
        (supplier_name, contact_number)
        VALUES (?, ?)
    `

    const [supplier] = await db.execute(insertQuery, [
        supplier_name,
        contact_number


    ])

    res.status(201).json({
        message: "done",
        supplier
    })
})


app.post("/auth/add/sales", async (req, res, next) => {
    const { quantity_sold, sale_date } = req.body

    const insertQuery = `
        INSERT INTO sales 
        (quantity_sold, sale_date)
        VALUES (?, ?)
    `

    const [sales] = await db.execute(insertQuery, [
        quantity_sold,
        sale_date


    ])

    res.status(201).json({
        message: "done",
        sales
    })
})

