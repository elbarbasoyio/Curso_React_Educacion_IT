import { useEffect, useState } from 'react'
import './Ingreso.css'

import { prodVacio } from './Index'

export default function Ingreso(props) {
    const { enviar, productoIni, editarID, borrarForm} = props

    const [ producto, setProducto ] = useState(prodVacio)

    useEffect(() => {
        setProducto(productoIni)
    },[productoIni])

    function formInvalid() {
        const p = producto
        const noValido =
            //!p.nombre ||
            !/^[a-zA-Z ]{2,}$/.test(p.nombre) ||
            !p.precio ||
            !p.stock ||
            !p.marca ||
            !p.categoria ||
            !p.detalles ||
            !p.foto

        return noValido
    }

    const onSubmit = e => {
        e.preventDefault()
        //console.log(producto)
        enviar(producto)

        setProducto(prodVacio)
    }

    return (
        <div className="Ingreso">
            <form onSubmit={onSubmit} >
                {/* ------- Campo nombre ------- */}
                <div className="form-group">
                    <label htmlFor="nombre">nombre</label>
                    <input type="text" id="nombre" className="form-control" value={producto.nombre} onChange={e => setProducto({...producto, nombre: e.target.value})} />
                </div>

                {/* ------- Campo precio ------- */}
                <div className="form-group">
                    <label htmlFor="precio">precio</label>
                    <input type="number" id="precio" className="form-control" value={producto.precio} onChange={e => setProducto({...producto, precio: e.target.value})} />
                </div>

                {/* ------- Campo stock ------- */}
                <div className="form-group">
                    <label htmlFor="stock">stock</label>
                    <input type="number" id="stock" className="form-control" value={producto.stock} onChange={e => setProducto({...producto, stock: e.target.value})} />
                </div>

                {/* ------- Campo marca ------- */}
                <div className="form-group">
                    <label htmlFor="marca">marca</label>
                    <input type="text" id="marca" className="form-control" value={producto.marca} onChange={e => setProducto({...producto, marca: e.target.value})} />
                </div>

                {/* ------- Campo categoria ------- */}
                <div className="form-group">
                    <label htmlFor="categoria">categoria</label>
                    <input type="text" id="categoria" className="form-control" value={producto.categoria} onChange={e => setProducto({...producto, categoria: e.target.value})} />
                </div>

                {/* ------- Campo detalles ------- */}
                <div className="form-group">
                    <label htmlFor="detalles">detalles</label>
                    <input type="text" id="detalles" className="form-control" value={producto.detalles} onChange={e => setProducto({...producto, detalles: e.target.value})} />
                </div>

                {/* ------- Campo foto ------- */}
                <div className="form-group">
                    <label htmlFor="foto">foto</label>
                    <input type="text" id="foto" className="form-control" value={producto.foto} onChange={e => setProducto({...producto, foto: e.target.value})} />
                </div>

                {/* ------- Campo envio ------- */}
                <div className="form-group form-check">
                    <input type="checkbox" id="envio" className="form-check-input" checked={producto.envio} onChange={e => setProducto({...producto, envio: e.target.checked})} />
                    <label htmlFor="envio">envio</label>
                </div>

                {/* ----- botón de envío ------ */}
                <div className="text-end">
                    { editarID && <input type="button" className="btn btn-danger btn-lg mt-5 mb-2 me-2" value="Cancelar" onClick={borrarForm} /> }
                    <button disabled={formInvalid()} className={`btn btn-${editarID ? 'warning' : 'success'} btn-lg mt-5 mb-2`}>
                        {editarID ? 'Actualizar' : 'Enviar'}
                    </button>
                </div>

            </form>
        </div>

    )
}