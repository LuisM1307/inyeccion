const express = require('express');
const mysql = require('mysql2'); 
const port = 3000
const app = express();


app.use(express.json());


const db = mysql.createConnection({
    host: 'mysql-14c80669-lhidalgopolanco-5765.j.aivencloud.com',
    user: 'avnadmin',
    password: 'AVNS_-USbKlnl83cqoWcHWOP',
    port: '12177',
    database: 'defaultdb'
});

app.get('/login-vulnerable', (req, res) => {
    const { usuario, password } = req.query;

    const query = `SELECT * FROM Usuarios WHERE usuario = ? AND password = ?`;

    db.query(query, [usuario, password], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Error interno del servidor" });
        }

        if (result.length > 0) {
            res.json({ mensaje: "Acceso permitido" });
        } else {
            res.json({ mensaje: "Credenciales incorrectas" });
        }
    });
});


app.listen(port, ()=>{
    console.log("server running in port:", port)
})