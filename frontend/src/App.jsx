import { useEffect, useState } from 'react'
import './App.css'

const API = 'http://localhost:8080/api/productos'

function App() {
  const [productos, setProductos] = useState([])
  const [mensaje, setMensaje] = useState('')
  const [editando, setEditando] = useState(null)
  const [form, setForm] = useState({
    ean: '', nombre: '', descripcion: '', cantidad: '', precio: ''
  })

  async function cargar() {
    try {
      const r = await fetch(API)
      if (!r.ok) throw new Error()
      setProductos(await r.json())
      setMensaje('')
    } catch {
      setMensaje('No se pudo conectar con el servidor Java.')
    }
  }

  useEffect(() => { cargar() }, [])

  function cambiar(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function guardar(e) {
    e.preventDefault()
    const datos = new URLSearchParams(form)
    const url = editando ? `${API}/${editando}` : API

    try {
      const r = await fetch(url, {
        method: editando ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: datos
      })
      if (!r.ok) throw new Error()
      setMensaje(editando ? 'Producto actualizado.' : 'Producto registrado.')
      limpiar()
      cargar()
    } catch {
      setMensaje('No se pudo guardar el producto.')
    }
  }

  function limpiar() {
    setForm({ ean: '', nombre: '', descripcion: '', cantidad: '', precio: '' })
    setEditando(null)
  }

  function editar(p) {
    setEditando(p.id)
    setForm({
      ean: p.ean,
      nombre: p.nombre,
      descripcion: p.descripcion,
      cantidad: String(p.cantidad),
      precio: String(p.precio)
    })
  }

  async function eliminar(id) {
    if (!confirm('¿Deseas eliminar este producto?')) return
    try {
      const r = await fetch(`${API}/${id}`, { method: 'DELETE' })
      if (!r.ok) throw new Error()
      setMensaje('Producto eliminado.')
      cargar()
    } catch {
      setMensaje('No se pudo eliminar el producto.')
    }
  }

  const total = productos.reduce((s, p) => s + p.cantidad, 0)

  return (
    <main className="app">
      <aside className="sidebar">
        <h1>TAYRA<span>.</span></h1>
        <p>GESTIÓN DE INVENTARIO</p>
        <div className="menu active">▦　 Inventario</div>
        <div className="menu">▤　 Productos</div>
        <div className="menu">⚙　 Administración</div>
        <div className="sidebar-bottom">Sistema de gestión<br/>TAYRA · 2026</div>
      </aside>

      <section className="content">
        <header>
          <div><small>PANEL DE CONTROL</small><h2>Inventario</h2></div>
          <span className="status">● Sistema conectado</span>
        </header>

        <section className="stats">
          <article><small>PRODUCTOS REGISTRADOS</small><strong>{productos.length}</strong></article>
          <article><small>UNIDADES EN INVENTARIO</small><strong>{total}</strong></article>
          <article><small>VALOR DEL INVENTARIO</small><strong>{productos.reduce((s,p)=>s+p.cantidad*p.precio,0).toLocaleString('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0})}</strong></article>
        </section>

        {mensaje && <div className="message">{mensaje}</div>}

        <section className="panel">
          <h3>{editando ? 'Actualizar producto' : 'Registrar producto'}</h3>
          <form onSubmit={guardar}>
            <input name="ean" placeholder="Código EAN" value={form.ean} onChange={cambiar} required />
            <input name="nombre" placeholder="Nombre del producto" value={form.nombre} onChange={cambiar} required />
            <input name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={cambiar} />
            <input name="cantidad" type="number" min="0" placeholder="Cantidad" value={form.cantidad} onChange={cambiar} required />
            <input name="precio" type="number" min="0" step="0.01" placeholder="Precio" value={form.precio} onChange={cambiar} required />
            <button className="primary">{editando ? 'Guardar cambios' : 'Registrar producto'}</button>
            {editando && <button type="button" className="secondary" onClick={limpiar}>Cancelar</button>}
          </form>
        </section>

        <section className="panel">
          <div className="table-title"><h3>Productos registrados</h3><button className="secondary" onClick={cargar}>Actualizar lista ↻</button></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>EAN</th><th>PRODUCTO</th><th>CANTIDAD</th><th>PRECIO</th><th>ACCIONES</th></tr></thead>
              <tbody>
                {productos.map(p => (
                  <tr key={p.id}>
                    <td>{p.id}</td><td>{p.ean}</td><td><b>{p.nombre}</b><small className="desc">{p.descripcion}</small></td>
                    <td>{p.cantidad}</td><td>{Number(p.precio).toLocaleString('es-CO')}</td>
                    <td><button className="edit" onClick={()=>editar(p)}>Editar</button> <button className="delete" onClick={()=>eliminar(p.id)}>Eliminar</button></td>
                  </tr>
                ))}
                {productos.length === 0 && <tr><td colSpan="6" className="empty">No hay productos registrados.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </main>
  )
}

export default App
