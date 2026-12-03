package com.tayra.api;

import com.tayra.dao.ProductoDAO;
import com.tayra.model.Producto;
import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpExchange;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.sql.SQLException;
import java.util.*;

public class ServidorAPI {

    private static final ProductoDAO dao = new ProductoDAO();

    public static void main(String[] args) throws IOException {
        HttpServer servidor = HttpServer.create(
            new InetSocketAddress(8080), 0
        );

        servidor.createContext("/api/productos", ServidorAPI::manejar);
        servidor.start();

        System.out.println("TAYRA API iniciada en http://localhost:8080/api/productos");
    }

    private static void manejar(HttpExchange ex) throws IOException {
        cors(ex);

        String metodo = ex.getRequestMethod();

        if (metodo.equalsIgnoreCase("OPTIONS")) {
            ex.sendResponseHeaders(204, -1);
            return;
        }

        try {
            String[] ruta = ex.getRequestURI().getPath().split("/");
            int id = ruta.length > 3 ? Integer.parseInt(ruta[3]) : 0;

            if (metodo.equalsIgnoreCase("GET")) {
                responder(ex, 200, jsonProductos(dao.listar()));

            } else if (metodo.equalsIgnoreCase("POST")) {
                Producto p = leerProducto(ex);
                dao.crear(p);
                responder(ex, 201, "{\"mensaje\":\"Producto registrado\"}");

            } else if (metodo.equalsIgnoreCase("PUT")) {
                if (id <= 0) {
                    responder(ex, 400, "{\"error\":\"ID inválido\"}");
                    return;
                }
                Producto p = leerProducto(ex);
                p.setId(id);
                boolean ok = dao.actualizar(p);
                responder(ex, ok ? 200 : 404,
                    "{\"mensaje\":\"Operación procesada\"}");

            } else if (metodo.equalsIgnoreCase("DELETE")) {
                if (id <= 0) {
                    responder(ex, 400, "{\"error\":\"ID inválido\"}");
                    return;
                }
                boolean ok = dao.eliminar(id);
                responder(ex, ok ? 200 : 404,
                    "{\"mensaje\":\"Operación procesada\"}");

            } else {
                responder(ex, 405, "{\"error\":\"Método no permitido\"}");
            }

        } catch (SQLException | IllegalArgumentException e) {
            e.printStackTrace();
            responder(ex, 400, "{\"error\":\"Datos inválidos o error de base de datos\"}");
        }
    }

    private static Producto leerProducto(HttpExchange ex) throws IOException {
        String cuerpo = new String(
            ex.getRequestBody().readAllBytes(), StandardCharsets.UTF_8
        );

        Map<String, String> datos = new HashMap<>();

        for (String campo : cuerpo.split("&")) {
            String[] partes = campo.split("=", 2);
            if (partes.length == 2) {
                datos.put(
                    URLDecoder.decode(partes[0], StandardCharsets.UTF_8),
                    URLDecoder.decode(partes[1], StandardCharsets.UTF_8)
                );
            }
        }

        String ean = datos.getOrDefault("ean", "");
        String nombre = datos.getOrDefault("nombre", "");
        String descripcion = datos.getOrDefault("descripcion", "");
        int cantidad = Integer.parseInt(datos.getOrDefault("cantidad", "0"));
        double precio = Double.parseDouble(
            datos.getOrDefault("precio", "0").replace(",", ".")
        );

        if (ean.isBlank() || nombre.isBlank() || cantidad < 0 || precio < 0) {
            throw new IllegalArgumentException("Datos inválidos");
        }

        return new Producto(ean, nombre, descripcion, cantidad, precio);
    }

    private static String jsonProductos(List<Producto> productos) {
        List<String> lista = new ArrayList<>();

        for (Producto p : productos) {
            lista.add("{"
                + "\"id\":" + p.getId() + ","
                + "\"ean\":\"" + escapar(p.getEan()) + "\","
                + "\"nombre\":\"" + escapar(p.getNombre()) + "\","
                + "\"descripcion\":\"" + escapar(p.getDescripcion()) + "\","
                + "\"cantidad\":" + p.getCantidad() + ","
                + "\"precio\":" + p.getPrecio()
                + "}");
        }

        return "[" + String.join(",", lista) + "]";
    }

    private static String escapar(String valor) {
        if (valor == null) return "";
        return valor.replace("\\", "\\\\")
                    .replace("\"", "\\\"")
                    .replace("\n", "\\n")
                    .replace("\r", "\\r");
    }

    private static void cors(HttpExchange ex) {
        ex.getResponseHeaders().set(
            "Access-Control-Allow-Origin", "http://localhost:5173"
        );
        ex.getResponseHeaders().set(
            "Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS"
        );
        ex.getResponseHeaders().set(
            "Access-Control-Allow-Headers", "Content-Type"
        );
    }

    private static void responder(
        HttpExchange ex, int codigo, String contenido
    ) throws IOException {
        byte[] bytes = contenido.getBytes(StandardCharsets.UTF_8);
        ex.getResponseHeaders().set(
            "Content-Type", "application/json; charset=UTF-8"
        );
        ex.sendResponseHeaders(codigo, bytes.length);
        try (var salida = ex.getResponseBody()) {
            salida.write(bytes);
        }
    }
}
