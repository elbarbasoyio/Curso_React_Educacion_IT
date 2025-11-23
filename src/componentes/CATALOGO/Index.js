import './Index.css'

import { Card } from './Card'
import { useDispatch, useSelector } from 'react-redux'
import { accionAddProdCarrito, accionGetProductos, accionIncCantProdCarrito, accionSetBusquedaEnable, accionSetTextoBusqueda } from '../../state/actions'
import { useContext, useEffect } from 'react'
import { MensajeContext } from '../../App'


export function Index() {

    const productos = useSelector(state => state.productos.listado)
    const carrito = useSelector(state => state.carrito.listado)
    const dispatch = useDispatch()

    const { setMensaje } = useContext(MensajeContext)

    useEffect(() => {
        console.log('***** Pedir Productos (Catálogo) *****')

        async function pedir() {
            dispatch(accionGetProductos([]))
        }
        pedir()
        dispatch(accionSetBusquedaEnable(true))
        dispatch(accionSetTextoBusqueda(''))
    }, [dispatch])

    function agregarProdCarritoID(id) {
        console.log('agregarProdCarritoID', id)

        const producto = productos.find(p => p.id === id)
        console.log(producto)
        let productoFound = carrito.find(prodC => prodC.id === producto.id)
        if (!productoFound) {
            dispatch(accionAddProdCarrito(producto))
            setMensaje({texto: 'Producto Agregado al carrito!', tipo: 'success'})
        }
        else {
            dispatch(accionIncCantProdCarrito(id,1))
            setMensaje({texto: 'Producto Sumado al carrito!', tipo: 'warning'})
        }
    }

    const texto = useSelector(state => state.busqueda.texto)
    const productosFiltrados = productos.filter(producto => texto? producto.nombre.toLowerCase().includes(texto): true)

    return (
        <div className="Catalogo">
            <div className="card">
                <div className="card-header">
                    <h1 className="text-center text-danger">Listado de productos</h1>
                </div>

                <div className="card-body">
                    {productosFiltrados.length === 0 && <h3 className='alert alert-danger w-75 m-auto text-center'>No hay productos</h3>}
                    {
                        productosFiltrados.map((producto, index) => 
                            <Card 
                                key={index} 
                                producto={producto}
                                agregarProdCarritoID={agregarProdCarritoID}
                            />
                        )
                    }
                </div>

            </div>
        </div>
    )
}