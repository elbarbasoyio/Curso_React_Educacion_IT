import { useContext, useEffect, useState } from 'react'

import './Index.css'

import Ingreso from './Ingreso'
import { Tabla } from './Tabla'

import { useDispatch, useSelector } from 'react-redux'
import { accionActualizarProducto, accionBorrarProducto, accionGetProductos, accionGuardarProducto, accionSetBusquedaEnable, accionSetTextoBusqueda } from '../../state/actions'

import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { MensajeContext } from '../../App'

export const prodVacio = {
    nombre: '',
    precio: '',
    stock: '',
    marca: '',
    categoria: '',
    detalles: '',
    foto: '',
    envio: ''
}

export function Index() {
    const productos = useSelector(state => state.productos.listado)
    const [productoIni, setProductoIni] = useState(prodVacio)
    const [editarID, setEditarID] = useState(null)

    const dispatch = useDispatch()

    const { setMensaje } = useContext(MensajeContext)

    useEffect(() => {
        console.log('***** Pedir Productos (Alta) *****')

        async function pedir() {
            dispatch(accionGetProductos([]))
        }
        pedir()
        dispatch(accionSetBusquedaEnable(true))
        dispatch(accionSetTextoBusqueda(''))
    }, [dispatch])

    // ------------------------------------------------------------------
    //   Control del menú modal de confirmación de borrado de producto
    // ------------------------------------------------------------------
    const [borrarID, setBorrarID] = useState(null)
    const [showBorrar, setShowBorrar] = useState(false);
    const cerrarBorrar = () => {
        setBorrarID(null)
        setShowBorrar(false)
    }
    const mostrarBorrar = () => setShowBorrar(true);

    // --------------------------------------------------
    //    Incorporación / actualización de un producto
    // --------------------------------------------------
    async function enviar(producto) {
        //console.log(producto)

        if (!editarID) {
            dispatch(accionGuardarProducto(producto))
            setMensaje({ texto: 'Producto agregado', tipo: 'success', timer: 1000 })
        }
        else {
            dispatch(accionActualizarProducto(editarID, producto))
            setMensaje({ texto: 'Producto editado', tipo: 'warning', timer: 1000 })
        }

        setEditarID(null)
        setProductoIni(prodVacio)
    }

    // ----------------------------------------------
    //           Edición de un producto
    // ----------------------------------------------
    function editar(id) {
        const prod = productos.find(p => p.id === id)
        setProductoIni(prod)
        setEditarID(id)
    }

    function borrarForm() {
        setProductoIni(prodVacio)
        setEditarID(null)
    }

    // ----------------------------------------------
    //         Eliminación de un producto
    // ----------------------------------------------
    function borrar(id) {
        //console.log('borrar', id)

        if (id) {
            setBorrarID(id)
            mostrarBorrar()
        }
    }

    async function goBorrar() {
        dispatch(accionBorrarProducto(borrarID))
        cerrarBorrar()
    }

    const texto = useSelector(state => state.busqueda.texto)
    const productosFiltrados = productos.filter(producto => texto? producto.nombre.toLowerCase().includes(texto): true)

    return (
        <div className="Alta">
            <div className="card">
                <div className="card-header">
                    <h1 className="text-center text-primary">ABM de producto</h1>
                </div>

                <Modal show={showBorrar} onHide={cerrarBorrar}>
                    <Modal.Header closeButton>
                        <Modal.Title>Borrado de Producto</Modal.Title>
                    </Modal.Header>

                    <Modal.Body>
                        ¿Desea eliminar el producto {productos.find(p => p.id === borrarID)?.nombre}?
                    </Modal.Body>

                    <Modal.Footer>
                        <Button variant="secondary" onClick={cerrarBorrar}>Cancelar</Button>
                        <Button variant="danger" onClick={goBorrar}>Aceptar</Button>
                    </Modal.Footer>
                </Modal>

                <div className="card-body p-5">
                    <Ingreso
                        enviar={enviar}
                        editarID={editarID}
                        productoIni={productoIni}
                        borrarForm={borrarForm}
                    />
                    <br />
                    <Tabla
                        productos={productosFiltrados}
                        editar={editar}
                        editarID={editarID}
                        borrar={borrar}
                    />
                </div>
            </div>
        </div>
    )
}