import './Card.css'

export const Card = props => {

    const { producto, agregarProdCarritoID } = props

    return (
        <div className="Card">
            <div className="card">
                <div className="card-header">
                    <h2 className="text-center text-primary">{producto.nombre}</h2>
                </div>
                <div className="card-body">
                    <div className="text-center"><img src={producto.foto} alt="" /></div>
                    <p><b>Precio: </b>${producto.precio}</p>
                    <p><b>Stock: </b>{producto.stock}</p>
                    <p><b>Marca: </b>{producto.marca}</p>
                    <p><b>Categoría: </b>{producto.categoria}</p>
                    <p><b>Detalles: </b>{producto.detalles}</p>
                    <br />
                    <p><b>Envío: </b>{producto.envio? 'Si' : 'No'}</p>
                    <br />
                    <div className="text-center"><button className='btn btn-success' onClick={
                        () => agregarProdCarritoID(producto.id)
                    }>Agregar al carrito</button></div>
                    <br />                    
                </div>
            </div>
        </div>
    )
}