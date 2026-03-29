const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const app = express();
const PORT = 3002;

// Para evitar errores de CORS
app.use(cors());

// Pool por connection string
const pool = new Pool({
    connectionString: 'postgres://tu_usuario:tu_password@localhost:5432/practica_node_pg'
});

app.get('/clientes', async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM clientes');
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al consultar clientes' });
    }
});

app.listen(PORT, () => console.log(`Servidor clientes corriendo en http://localhost:${PORT}`));

