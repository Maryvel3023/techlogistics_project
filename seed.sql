-- Insertar datos iniciales
INSERT INTO clientes (nombre, correo, telefono)
VALUES ('Juan Pérez', 'juan@example.com', '3001234567'),
       ('Ana Gómez', 'ana@example.com', '3019876543');

INSERT INTO productos (nombre, descripcion, precio)
VALUES ('Laptop', 'Laptop Lenovo 15 pulgadas', 2500000),
       ('Celular', 'Samsung Galaxy S21', 3800000);

INSERT INTO transportistas (nombre, vehiculo, telefono)
VALUES ('Carlos Ruiz', 'Camión', '3021112233'),
       ('Pedro Torres', 'Moto', '3032223344');

INSERT INTO rutas (origen, destino, distancia_km)
VALUES ('Bogotá', 'Medellín', 415),
       ('Bogotá', 'Cali', 460);

INSERT INTO estados_envio (estado)
VALUES ('Pendiente'),
       ('En tránsito'),
       ('Entregado');

INSERT INTO pedidos (cliente_id, producto_id, transportista_id, ruta_id, estado_envio_id)
VALUES (1, 1, 1, 1, 1),
       (2, 2, 2, 2, 2);
