const express = require('express');
const sql = require('mssql');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

/* ================== MIDDLEWARE ================== */
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

/* ================== MSSQL CONFIG ================== */
const dbConfig = {
    user: 'sa',
    password: '123',
    server: 'SahaZz',       // your SQL Server name
    database: 'SOXO_PROJ',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

/* ================== CONNECT DB ================== */
sql.connect(dbConfig)
    .then(() => console.log('MSSQL Connected'))
    .catch(err => console.log('DB Error:', err));

/* ================== API ================== */
app.post('/Api/saveEmployees', async (req, res) => {
    try {
        // Angular FormData -> data
        const obj = req.body.obj;
        console.log(obj);

        await sql.request()
            .input('EmpName', sql.VarChar, obj.EmpName)
            .input('Age', sql.Int, obj.Age)
            .query(`
        INSERT INTO Employees (EmpName, Age)
        VALUES (@EmpName, @Age)
      `);

        res.json({
            success: true,
            message: 'Employee saved successfully'
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

/* ================== SERVER ================== */
app.listen(3000, () => {
    console.log(' Server running on http://localhost:3000');
});
