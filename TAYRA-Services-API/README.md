
# TAYRA Services API

**Proyecto:** TAYRA - Sistema de gestión de inventarios  
**Versión:** 1.0.0  
**Tecnología:** Node.js, Express y MySQL  
**Puerto:** 3001

## 1. Descripción

TAYRA Services API es un servicio web REST desarrollado para gestionar productos y recepciones de mercancía del sistema TAYRA.

Permite consultar, registrar, actualizar y eliminar productos, además de registrar recepciones y actualizar automáticamente las existencias del inventario.

## 2. Tecnologías utilizadas

- Node.js
- Express
- MySQL
- mysql2
- dotenv
- CORS
- JavaScript

## 3. Estructura del proyecto

- `config/`: configuración de conexión a la base de datos.
- `controllers/`: lógica de los servicios.
- `routes/`: definición de rutas.
- `docs/`: documentación técnica.
- `server.js`: punto de entrada de la API.

## 4. Configuración

Instalar las dependencias:

```bash
npm install
```

Crear un archivo `.env` con la configuración local:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=tayra_java_test
DB_PORT=3306
PORT=3001
```

Iniciar el servidor:

```bash
npm start
```

Dirección local:

`http://127.0.0.1:3001`

## 5. Servicios de productos

Ruta base: `/api/productos`

| Método | Endpoint | Función |
|---|---|---|
| GET | `/api/productos` | Consultar productos |
| GET | `/api/productos/:id` | Consultar un producto |
| POST | `/api/productos` | Registrar producto |
| PUT | `/api/productos/:id` | Actualizar producto |
| DELETE | `/api/productos/:id` | Eliminar producto |

## 6. Servicios de recepciones

Ruta base: `/api/recepciones`

| Método | Endpoint | Función |
|---|---|---|
| GET | `/api/recepciones` | Consultar historial de recepciones |
| POST | `/api/recepciones` | Registrar recepción de mercancía |

Al registrar una recepción, el sistema guarda el movimiento y actualiza las existencias del producto mediante una transacción en la base de datos.

## 7. Ejemplo de recepción

Solicitud POST:

`/api/recepciones`

```json
{
  "producto_id": 3,
  "cantidad": 5,
  "observacion": "Recepcion de mercancia"
}
```

Respuesta esperada:

```json
{
  "mensaje": "Recepción registrada y existencias actualizadas.",
  "producto_id": 3,
  "cantidad_recibida": 5
}
```

## 8. Seguridad y validaciones

- Consultas parametrizadas para interactuar con MySQL.
- Validación de datos recibidos.
- Manejo de errores HTTP.
- Control de registros inexistentes.
- Uso de variables de entorno para la configuración.

## 9. Pruebas realizadas

Se verificaron las operaciones CRUD de productos y los servicios de recepción.

En la prueba de recepción se registraron 5 unidades para el producto Hilo Azul (ID 3). Se comprobó que las existencias aumentaron de 10 a 15 unidades y que el movimiento quedó guardado en el historial.

## 10. Repositorio

GitHub: https://github.com/eder32138-sudo/TAYRA-Java

**Proyecto desarrollado como parte de la formación Tecnólogo en Análisis y Desarrollo de Software (ADSO), SENA.**
