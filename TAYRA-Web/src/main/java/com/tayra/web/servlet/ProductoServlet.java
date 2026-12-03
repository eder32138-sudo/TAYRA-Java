package com.tayra.web.servlet;

import com.tayra.dao.ProductoDAO;
import com.tayra.model.Producto;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.sql.SQLException;

// Servlet encargado de consultar y registrar productos.
@WebServlet("/productos")
public class ProductoServlet extends HttpServlet {

    private final ProductoDAO productoDAO = new ProductoDAO();

    // Método GET: muestra el listado de productos.
    @Override
    protected void doGet(HttpServletRequest request,
                         HttpServletResponse response)
            throws ServletException, IOException {

        try {
            request.setAttribute("productos", productoDAO.listar());
            request.getRequestDispatcher("/productos/listar.jsp")
                   .forward(request, response);

        } catch (SQLException e) {
            throw new ServletException("Error al consultar productos", e);
        }
    }

    // Método POST: registra un producto nuevo.
    @Override
    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");

        try {
            String ean = request.getParameter("ean");
            String nombre = request.getParameter("nombre");
            String descripcion = request.getParameter("descripcion");
            int cantidad = Integer.parseInt(request.getParameter("cantidad"));
            double precio = Double.parseDouble(request.getParameter("precio"));

            Producto producto = new Producto(
                ean, nombre, descripcion, cantidad, precio
            );

            productoDAO.crear(producto);

            response.sendRedirect(request.getContextPath() + "/productos");

        } catch (SQLException | NumberFormatException e) {
            throw new ServletException("No fue posible registrar el producto", e);
        }
    }
}
