import fetch from 'node-fetch';

async function simularPedido() {
  const nuevoPedido = {
    cliente_id: 1,
    producto_id: 2,
    transportista_id: 1,
    ruta_id: 2,
    estado_envio_id: 1
  };

  const res = await fetch('http://localhost:3000/pedidos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(nuevoPedido)
  });

  const data = await res.json();
  console.log('Pedido simulado creado:', data);
}

simularPedido();
