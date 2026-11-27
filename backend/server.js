
const express = require("express");
const cors = require("cors");

const { sql, poolPromise } = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// 1. SELECT - Get All Contacts
app.get("/api/contactform", async (req, res) => {
    try {
        const pool = await poolPromise;

        const result = await pool.request().query(
            "SELECT * FROM contactform"
        );

        res.status(200).json(result.recordset);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 2. INSERT - Add New Contact
app.post("/api/Add", async (req, res) => {
    try {
        const { name, number, email, message } = req.body;

        const pool = await poolPromise;

        const result = await pool.request()
            .input("name", sql.NVarChar(100), name)
            .input("number", sql.NVarChar(20), number)
            .input("email", sql.NVarChar(150), email)
            .input("message", sql.NVarChar(sql.MAX), message)
            .query(`
                INSERT INTO contactform
                (name, [number], email, message)
                OUTPUT INSERTED.*
                VALUES
                (@name, @number, @email, @message)
            `);

        res.status(201).json({
            message: "Contact added successfully",
            data: result.recordset[0]
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 3. UPDATE - Edit Contact
app.put("/api/edit/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, number, email, message } = req.body;

        const pool = await poolPromise;

        const result = await pool.request()
            .input("id", sql.Int, Number(id))
            .input("name", sql.NVarChar(100), name)
            .input("number", sql.NVarChar(20), number)
            .input("email", sql.NVarChar(150), email)
            .input("message", sql.NVarChar(sql.MAX), message)
            .query(`
                UPDATE contactform
                SET
                    name = @name,
                    [number] = @number,
                    email = @email,
                    message = @message
                WHERE id = @id;
                SELECT * FROM contactform WHERE id = @id;
            `);

        res.status(200).json({
            message: "Contact updated successfully",
            data: result.recordset[0]
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 4. DELETE - Delete Contact
app.delete("/api/delete/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const pool = await poolPromise;

        const result = await pool.request()
            .input("id", sql.Int, Number(id))
            .query(`
                DELETE FROM contactform
                WHERE id = @id
            `);

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.status(200).json({
            message: "Contact deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// Start Server
app.listen(process.env.PORT || 5000, () => {
    console.log("Server running on port 5000");
});
