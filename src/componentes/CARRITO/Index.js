import './Index.css'

import { Tabla } from './Tabla'

import * as servicioPedidos from '../../servicios/pedidos'
import { useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { accionBorrarProdCarrito, accionGetProductos, accionIncCantProdCarrito, accionSetBusquedaEnable, accionSetCarrito, accionSetTextoBusqueda } from '../../state/actions'

import { useContext, useEffect } from 'react'
import { MensajeContext } from '../../App'


export function Index() {
    const carrito = useSelector(state => state.carrito.listado)
    const dispatch = useDispatch()

    const navigate = useNavigate()

    const { setMensaje } = useContext(MensajeContext)

    useEffect(() => {
        console.log('***** Pedir Productos (Carrito) *****')

        async function pedir() {
            dispatch(accionGetProductos([]))
        }
        pedir()
        dispatch(accionSetBusquedaEnable(false))
        dispatch(accionSetTextoBusqueda(''))
    }, [dispatch])

    function borrar(id) {
        console.log('borrar', id)

        const index = carrito.findIndex(p => p.id === id)
        if (index !== -1) {
            dispatch(accionBorrarProdCarrito(id))
        }
    }

    function incrementarCant(id) {
        console.log('incrementarCant', id)

        const producto = carrito.find(p => p.id === id)
        if (producto.cantidad < producto.stock) {
            dispatch(accionIncCantProdCarrito(id, 1))
        }
    }

    function decrementarCant(id) {
        console.log('decrementarCant', id)
        const producto = carrito.find(p => p.id === id)

        if (producto.cantidad > 1) {
            dispatch(accionIncCantProdCarrito(id, -1))
        }
    }

    function borrarCarrito() {
        dispatch(accionSetCarrito([]))
    }

    async function pedir() {
        console.log('pedir')

        const pedidoEnviado = await servicioPedidos.enviar({ 
            fyh: new Date().toLocaleString(),
            pedido: carrito 
        })
        console.log(pedidoEnviado)

        borrarCarrito()

        //alert('Pedido realizado!')
        setMensaje({texto: 'Pedido realizado!', tipo: 'success', timer: 2000})

        navigate('/')
    }

    function borrarAll() {
        borrarCarrito()
        setMensaje({texto: 'Carrito borrado!', tipo: 'danger'})
    }

    return (
        <div className="Carrito">
            <div className="card">
                <div className="card-header">
                    <h1 className="text-center text-success">Carrito de compras</h1>
                </div>
                <div className="card-body">
                    {carrito.length === 0 && <h3 className='alert alert-danger w-75 m-auto text-center'>Carrito vacío</h3>}
                    {carrito.length > 0 &&
                        <>
                            <button className="btn btn-danger btn-lg mb-3" onClick={borrarAll}>Borrar Todo</button>
                            <Tabla
                                carrito={carrito}
                                borrar={borrar}
                                incrementarCant={incrementarCant}
                                decrementarCant={decrementarCant}
                            />
                            <div className="text-end">
                                <button className="btn btn-primary mt-3 btn-lg float-right" onClick={pedir}>Pedir</button>
                            </div>
                        </>
                    }
                </div>
            </div>
        </div>
    )
}
