<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ page import="java.util.List" %>
<%@ page import="com.tayra.model.Producto" %>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inventario TAYRA</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #111827;
            color: white;
            margin: 0;
            padding: 30px;
        }
        h1 { color: #facc15; }
        a {
            display: inline-block;
            background: #facc15;
            color: #111827;
            padding: 10px 16px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: bold;
            margin-bottom: 20px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            background: #1f2937;
        }
        th, td {
            padding: 12px;
            border: 1px solid #374151;
            text-align: left;
        }
        th { color: #facc15; }
    </style>
</head>
<body>

    <h1>Inventario TAYRA</h1>

    <a href="${pageContext.request.contextPath}/productos/registrar.html">Registrar producto</a>

    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>EAN</th>
                <th>Nombre</th>
                <th>DescripciÃ³n</th>
                <th>Cantidad</th>
                <th>Precio</th>
            </tr>
        </thead>
        <tbody>
        <%
            List<Producto> productos =
                (List<Producto>) request.getAttribute("productos");

            if (productos != null && !productos.isEmpty()) {
                for (Producto p : productos) {
        %>
            <tr>
                <td><%= p.getId() %></td>
                <td><%= p.getEan() %></td>
                <td><%= p.getNombre() %></td>
                <td><%= p.getDescripcion() %></td>
                <td><%= p.getCantidad() %></td>
                <td><%= p.getPrecio() %></td>
            </tr>
        <%
                }
            } else {
        %>
            <tr>
                <td colspan="6">No hay productos registrados.</td>
            </tr>
        <%
            }
        %>
        </tbody>
    </table>

</body>
</html>