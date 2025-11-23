import './Navbar.css'

import { NavLink } from "react-router-dom";
import logo from '../assets/logo.png'
import { useDispatch, useSelector } from 'react-redux';
import { accionSetTextoBusqueda } from '../state/actions';


export const Navbar = () => {

    const numItemsCarrito = useSelector(state => state.carrito.listado.length)
    const busquedaEnable = useSelector(state => state.busqueda.enable)
    const texto = useSelector(state => state.busqueda.texto)

    const dispatch = useDispatch()

    const onSubmit = e => {
        e.preventDefault()

        dispatch(accionSetTextoBusqueda(texto))
    }

    const onChange = e => {
        e.preventDefault()

        const textoValue = e.target.value
        dispatch(accionSetTextoBusqueda(textoValue))
    }

    return (
        <nav className="navbar navbar-expand-md navbar-dark bg-dark">
            <div className="container-fluid">
                <NavLink className="navbar-brand" to="/">
                    <img src={logo} alt="logo EC" /> <b><i>Ecommerce</i></b>
                </NavLink>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/catalogo">Catágolo</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/alta">Alta</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/carrito">Carrito <span className="badge bg-danger">{numItemsCarrito || ''}</span></NavLink>
                        </li>
                    </ul>
                    {busquedaEnable &&
                        <form className="d-flex ms-4" onSubmit={onSubmit}>
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={texto} onChange={onChange} />
                            <button className="btn btn-outline-light" type="submit">Search</button>
                        </form>
                    }
                </div>
            </div>
        </nav>
    )
}