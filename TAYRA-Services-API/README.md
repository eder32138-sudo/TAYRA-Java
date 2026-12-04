# TAYRA Services API

## Información general
Proyecto: TAYRA - Sistema de gestión de inventarios.
Versión: 1.0.0.
Tecnologías: Node.js, Express, JavaScript y MySQL.
Puerto: 3001.

## Descripción
API REST para gestionar productos y recepciones de mercancía del sistema TAYRA.

## Tecnologías
- Node.js
- Express
- MySQL
- mysql2
- dotenv
- CORS

## Servicios de productos
Ruta base: /api/productos

| Método | Endpoint | Función |
| GET | /api/productos | Consultar productos |
| GET | /api/productos/:id | Consultar producto por ID |
| POST | /api/productos | Registrar producto |
| PUT | /api/productos/:id | Actualizar producto |
| DELETE | /api/productos/:id | Eliminar producto |

## Servicios de recepciones
Ruta base: /api/recepciones

| Método | Endpoint | Función |
| GET | /api/recepciones | Consultar historial |
| POST | /api/recepciones | Registrar recepción |

Al registrar una recepción se guarda el movimiento y se actualizan las existencias del producto mediante una transacción.

## Instalación y ejecución
Instalar dependencias:

npm install

Configurar las variables de entorno en un archivo .env local.

Iniciar el servidor:

npm start

Dirección local: http://127.0.0.1:3001

## Pruebas realizadas
Se probaron las operaciones CRUD de productos y los servicios de recepción.

Se registraron 5 unidades para el producto Hilo Azul (ID 3). Se verificó el registro en el historial y la actualización del inventario de 10 a 15 unidades.

## Repositorio
https://github.com/eder32138-sudo/TAYRA-Java

Proyecto desarrollado como parte de la formación ADSO del SENA.
