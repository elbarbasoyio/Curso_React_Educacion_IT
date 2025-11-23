import './Tabla.css'

export const Tabla = props => {

    const { carrito, borrar, incrementarCant, decrementarCant } = props
    return (
        <div className="Tabla">
            <div className="table-responsive">
                <table className="table table-dark">
                    <thead>
                        <tr>
                            <th><h5>nombre</h5></th>
                            <th><h5>marca</h5></th>
                            <th><h5>foto</h5></th>
                            <th><h5>precio unitario</h5></th>
                            <th><h5>cantidad</h5></th>
                            <th><h5>subtotal</h5></th>
                            <th><h5>acciones</h5></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            carrito.map((producto, index) =>
                                <tr key={index}>
                                    <td>{producto.nombre}</td>
                                    <td>{producto.marca}</td>
                                    <td><img width="100px" src={producto.foto} alt={"foto de " + producto.nombre} /></td>
                                    <td>${producto.precio}</td>
                                    <td>
                                        {producto.cantidad}
                                        <button className='btn btn-info ms-2' onClick={() => decrementarCant(producto.id)}>-</button>
                                        <button className='btn btn-info ms-2' onClick={() => incrementarCant(producto.id)}>+</button>
                                    </td>
                                    <td>
                                        ${(producto.precio * producto.cantidad).toFixed(2)}
                                    </td>
                                    <td>
                                        <button className='btn btn-danger' onClick={() => borrar(producto.id)}>Borrar</button>
                                    </td>
                                </tr>
                            )
                        }
                        <tr>
                            <th></th>
                            <th></th>
                            <th></th>
                            <th></th>
                            <th><h5>TOTAL</h5></th>
                            <th>
                                <h5>
                                    ${carrito.reduce((acc, p) => acc + Number(p.precio) * p.cantidad, 0).toFixed(2)}
                                </h5>
                            </th>
                            <th></th>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
