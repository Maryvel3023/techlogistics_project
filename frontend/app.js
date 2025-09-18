async function cargarPedidos() {
  const res = await fetch('http://localhost:3000/pedidos');
  const pedidos = await res.json();
  const contenedor = document.getElementById('app');
  contenedor.innerHTML = '<h2>Pedidos</h2><ul>' +
    pedidos.map(p => `<li>${p.cliente} - ${p.producto} - ${p.estado} (${p.origen} → ${p.destino})</li>`).join('') +
    '</ul>';
}

cargarPedidos();
