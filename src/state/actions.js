import { GUARDAR_PROD, ACTUALIZAR_PROD, BORRAR_PROD, GET_PRODS, SET_TEXTO, BUSQUEDA_ENABLE } from "./types"
import { ADD_PROD_CARRITO, BORRAR_PROD_CARRITO, INC_CANT_PROD_CARRITO, SET_CARRITO } from "./types"

// ----------------- acciones productos ---------------------
export const accionGetProductos = productos => {
    console.log('ACTION -> accionSetProductos', productos)

    return {
        type: GET_PRODS,
        productos
    }
}

export const accionGuardarProducto = producto => {
    console.log('ACTION -> accionGuardarProducto', producto)

    return {
        type: GUARDAR_PROD,
        producto
    }
}

export const accionActualizarProducto = (id,producto) => {
    console.log('ACTION -> accionActualizarProducto', id, producto)

    return {
        type: ACTUALIZAR_PROD,
        id,
        producto
    }
}

export const accionBorrarProducto = id => {
    console.log('ACTION -> accionBorrarProducto', id)

    return {
        type: BORRAR_PROD,
        id
    }
}

// ----------------- acciones carrito ---------------------
export const accionSetCarrito = listado => {
    console.log('ACTION -> accionSetCarrito', listado)

    return {
        type: SET_CARRITO,
        listado
    }
}

export const accionAddProdCarrito = producto => {
    console.log('ACTION -> accionAddProdCarrito', producto)

    return {
        type: ADD_PROD_CARRITO,
        producto
    }
}

export const accionIncCantProdCarrito = (id,paso) => {
    console.log('ACTION -> accionIncCantProdCarrito', id, paso)

    return {
        type: INC_CANT_PROD_CARRITO,
        id,
        paso
    }
}

export const accionBorrarProdCarrito = id => {
    console.log('ACTION -> accionBorrarProdCarrito', id)

    return {
        type: BORRAR_PROD_CARRITO,
        id
    }
}

// ----------------- acciones búsqueda ---------------------
export const accionSetBusquedaEnable = enable => {
    console.log('ACTION -> accionSetBusquedaEnable', enable)

    return {
        type: BUSQUEDA_ENABLE,
        enable
    }
}

export const accionSetTextoBusqueda = texto => {
    console.log('ACTION -> accionSetTextoBusqueda', texto)

    return {
        type: SET_TEXTO,
        texto
    }
}
