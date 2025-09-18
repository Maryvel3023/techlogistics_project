import express from 'express';
import pkg from 'pg';
import cors from 'cors';

const { Pool } = pkg;
const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'techlogistics',
  password: 'postgres',
  port: 5432,
});

app.get('/pedidos', async (req, res) => {
  const result = await pool.query(`
    SELECT p.id, c.nombre as cliente, pr.nombre as producto, t.nombre as transportista,
           r.origen, r.destino, e.estado, p.fecha
    FROM pedidos p
    JOIN clientes c ON p.cliente_id = c.id
    JOIN productos pr ON p.producto_id = pr.id
    JOIN transportistas t ON p.transportista_id = t.id
    JOIN rutas r ON p.ruta_id = r.id
    JOIN estados_envio e ON p.estado_envio_id = e.id
  `);
  res.json(result.rows);
});

app.post('/pedidos', async (req, res) => {
  const { cliente_id, producto_id, transportista_id, ruta_id, estado_envio_id } = req.body;
  const result = await pool.query(
    'INSERT INTO pedidos (cliente_id, producto_id, transportista_id, ruta_id, estado_envio_id) VALUES ($1,$2,$3,$4,$5) RETURNING *',
    [cliente_id, producto_id, transportista_id, ruta_id, estado_envio_id]
  );
  res.json(result.rows[0]);
});

app.listen(3000, () => {
  console.log('API corriendo en http://localhost:3000');
});
