const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.static('public')); // sirve HTML y assets desde public

const pool = new Pool({
    host: 'localhost',
    port: 5432,
    user: 'TU_USUARIO',
    password: 'Bcibcibci',
    database: 'practica_node_pg'
});

app.get('/finanzas', async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM finanzas_personales');
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al consultar finanzas_personales' });
    }
});

app.listen(PORT, () => console.log(`Servidor finanzas corriendo en http://localhost:${PORT}`));