import './Tabla.css'


export const Tabla = props => {
    const { productos, editar, editarID, borrar } = props

    return (
        <div className="Tabla">
            {productos.length === 0 && <h3 className='alert alert-danger'>No se encontraron productos</h3>}
            {productos.length > 0 &&
                <div className="table-responsive">
                    <table className="table table-dark">
                        <thead>
                            <tr>
                                <th><h5>#</h5></th>
                                <th><h5>nombre</h5></th>
                                <th><h5>precio</h5></th>
                                <th><h5>stock</h5></th>
                                <th><h5>marca</h5></th>
                                <th><h5>categoría</h5></th>
                                <th><h5>detalles</h5></th>
                                <th><h5>foto</h5></th>
                                <th><h5>envío</h5></th>
                                <th><h5>acciones</h5></th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                productos.map((producto, index) =>
                                    <tr key={index} style={{border: producto.id === editarID? '5px solid magenta': ''}}>
                                        <td>{producto.id}</td>
                                        <td>{producto.nombre}</td>
                                        <td>${producto.precio}</td>
                                        <td>{producto.stock}</td>
                                        <td>{producto.marca}</td>
                                        <td>{producto.categoria}</td>
                                        <td>{producto.detalles}</td>
                                        <td><img width="100px" src={producto.foto} alt={'foto de ' + producto.nombre} /></td>
                                        <td>{producto.envio ? 'Si' : 'No'}</td>
                                        <td>
                                            <button className="btn btn-warning mb-2" onClick={
                                                () => editar(producto.id)
                                            }>Editar</button>
                                            <br />
                                            <button disabled={editarID} className="btn btn-danger" onClick={
                                                () => borrar(producto.id)
                                            }>Borrar</button>
                                        </td>
                                    </tr>
                                )
                            }
                        </tbody>
                    </table>
                </div>
            }
        </div>
    )
}
