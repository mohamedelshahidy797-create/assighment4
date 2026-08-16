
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

// 1:
//add product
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

//retrieve product

app.get("/", async (req, res, next) => {
    const [data, fields] = await db.execute(`SELECT * FROM store`)

    if (!data?.length) {
        return res.status(404).json({ message: "no products" })
    }

    return res.status(200).json({
        message: "done",
        data
    })
})

//get product by id
app.get("/product/:productId" ,async (req , res , next )=>{
    const [data , fields] = await db.execute(`select * from store where product_id=?` ,[ req.params.productId])
    if (!data?.length) {
        return res.status(404).json({message:"invalid product ID"})
        
    }
    return res.status(200).json({message :"done" , data})
    
})

//update product
app.patch("/product/:productId", async (req, res, next) => {
    try {
        const { productId } = req.params
        const { product_price, stock_quantity } = req.body

        const updateQuery = `
            UPDATE store
            SET product_price = ?, stock_quantity = ?
            WHERE product_id = ?
        `

        const [data] = await db.execute(updateQuery, [
            product_price,
            stock_quantity,
            productId
        ])

        if (!data.affectedRows) {
            return res.status(404).json({
                message: "invalid product"
            })
        }

        return res.status(200).json({
            message: "Done",
            data
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
})

//delete product
app.delete("/product/:productId", async (req, res, next) => {
    try {
        const { productId } = req.params

        const deleteQuery = `delete from store where product_id=? `

        const [data] = await db.execute(deleteQuery, [
       
            productId
        ])

        if (!data.affectedRows) {
            return res.status(404).json({
                message: "invalid product id"
            })
        }

        return res.status(200).json({
            message: "Done",
            data
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
})

//add supplier
app.post("/auth/add/supplier", async (req, res, next) => {
    const { supplier_name, contact_number } = req.body

    const insertQuery = `
        INSERT INTO supplier
        (supplier_name, contact_number)
        VALUES (?, ?)
    `

    const [suppliers] = await db.execute(insertQuery, [
        supplier_name,
        contact_number
    ])

    res.status(201).json({
        message: "done",
        suppliers
    })
})

//retrieve supplier
app.get("/supplier", async (req, res, next) => {
    const [data, fields] = await db.execute(`SELECT * FROM supplier`)

    if (!data?.length) {
        return res.status(404).json({
            message: "no suppliers"
        })
    }

    return res.status(200).json({
        message: "done",
        data
    })
})

//update supplier
app.patch("/supplier/:supplierId", async (req, res, next) => {
    try {
        const { supplierId } = req.params
        const { supplier_name, contact_number } = req.body

        const updateQuery = `
            UPDATE supplier
            SET supplier_name = ?, contact_number = ?
            WHERE supplier_id = ?
        `

        const [data] = await db.execute(updateQuery, [
            supplier_name,
            contact_number,
            supplierId
        ])

        if (!data.affectedRows) {
            return res.status(404).json({
                message: "invalid supplier"
            })
        }

        return res.status(200).json({
            message: "Done",
            data
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
})

//delete supplier
app.delete("/supplier/:supplierId", async (req, res, next) => {
    try {
        const { supplierId } = req.params

        const deleteQuery = `
            DELETE FROM supplier
            WHERE supplier_id = ?
        `

        const [data] = await db.execute(deleteQuery, [
            supplierId
        ])

        if (!data.affectedRows) {
            return res.status(404).json({
                message: "invalid supplier id"
            })
        }

        return res.status(200).json({
            message: "Done",
            data
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
})

//add sale
app.post("/auth/add/sale", async (req, res, next) => {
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

//retrieve sales
app.get("/sales", async (req, res, next) => {
    const [data, fields] = await db.execute(`SELECT * FROM sales`)

    if (!data?.length) {
        return res.status(404).json({
            message: "no sales"
        })
    }

    return res.status(200).json({
        message: "done",
        data
    })
})
//add category column
app.patch("/product/add/category", async (req, res, next) => {
    try {
        const query = `
            ALTER TABLE store
            ADD COLUMN category VARCHAR(100)
        `

        await db.execute(query)

        return res.status(200).json({
            message: "Category column added successfully"
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
})
//remove category column
app.patch("/product/remove/category", async (req, res, next) => {
    try {
        const query = `
            ALTER TABLE store
            DROP COLUMN category
        `

        await db.execute(query)

        return res.status(200).json({
            message: "Category column removed successfully"
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
})
//change contact number datatype
app.patch("/supplier/change/contact-number", async (req, res, next) => {
    try {
        const query = `
            ALTER TABLE supplier
            MODIFY COLUMN contact_number VARCHAR(15)
        `

        await db.execute(query)

        return res.status(200).json({
            message: "ContactNumber changed to VARCHAR(15)"
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
})
//add NOT NULL constraint to product name
app.patch("/product/product-name/not-null", async (req, res, next) => {
    try {
        const query = `
            ALTER TABLE store
            MODIFY COLUMN product_name VARCHAR(255) NOT NULL
        `

        await db.execute(query)

        return res.status(200).json({
            message: "ProductName is now NOT NULL"
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
})
//insert required data
app.post("/auth/add/data", async (req, res, next) => {
    try {

        //add supplier
        const [supplier] = await db.execute(`
            INSERT INTO supplier
            (supplier_name, contact_number)
            VALUES (?, ?)
        `, [
            "FreshFoods",
            "01001234567"
        ])

        const supplierId = supplier.insertId

        //add products
        await db.execute(`
            INSERT INTO store
            (product_name, product_price, stock_quantity, supplier_id)
            VALUES (?, ?, ?, ?)
        `, [
            "Milk",
            15.00,
            50,
            supplierId
        ])

        await db.execute(`
            INSERT INTO store
            (product_name, product_price, stock_quantity, supplier_id)
            VALUES (?, ?, ?, ?)
        `, [
            "Bread",
            10.00,
            30,
            supplierId
        ])

        await db.execute(`
            INSERT INTO store
            (product_name, product_price, stock_quantity, supplier_id)
            VALUES (?, ?, ?, ?)
        `, [
            "Eggs",
            20.00,
            40,
            supplierId
        ])

        //add sale for Milk
        await db.execute(`
            INSERT INTO sales
            (quantity_sold, sale_date)
            VALUES (?, ?)
        `, [
            2,
            "2025-05-20"
        ])

        return res.status(201).json({
            message: "Data inserted successfully"
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
})
//update Bread price
app.patch("/product/bread", async (req, res, next) => {
    try {

        const [data] = await db.execute(`
            UPDATE store
            SET product_price = ?
            WHERE product_name = ?
        `, [
            25.00,
            "Bread"
        ])

        if (!data.affectedRows) {
            return res.status(404).json({
                message: "Bread not found"
            })
        }

        return res.status(200).json({
            message: "Bread price updated successfully",
            data
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
})
//delete Eggs
app.delete("/product/eggs", async (req, res, next) => {
    try {

        const [data] = await db.execute(`
            DELETE FROM store
            WHERE product_name = ?
        `, [
            "Eggs"
        ])

        if (!data.affectedRows) {
            return res.status(404).json({
                message: "Eggs not found"
            })
        }

        return res.status(200).json({
            message: "Eggs deleted successfully",
            data
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
})