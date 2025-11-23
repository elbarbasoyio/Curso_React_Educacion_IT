import { GUARDAR_PROD, ACTUALIZAR_PROD, BORRAR_PROD, GET_PRODS, SET_TEXTO, BUSQUEDA_ENABLE } from "./types"
import { ADD_PROD_CARRITO, BORRAR_PROD_CARRITO, INC_CANT_PROD_CARRITO, SET_CARRITO } from "./types"

// ------------  reducer usuario ---------------
const productosReducerIni = {
    listado: [],
}

export const productosReducer = (state = productosReducerIni, action) => {
    console.log('REDUCER -> productosReducer', state, action)

    let listado
    let index

    switch (action.type) {
        case GET_PRODS:
            return { ...state, listado: action.productos }

        case GUARDAR_PROD:
            listado = [...state.listado]
            listado.push({ ...action.producto })
            return { ...state, listado }

        case ACTUALIZAR_PROD:
            listado = [...state.listado]
            index = listado.findIndex(p => p.id === action.id)
            listado.splice(index, 1, action.producto)
            return { ...state, listado }

        case BORRAR_PROD:
            listado = [...state.listado]
            index = listado.findIndex(p => p.id === action.id)
            listado.splice(index, 1)
            return { ...state, listado }

        default:
            return state
    }
}


// ----------------- persistencia carrito en localstorage ----------------
const leerCarritoStorage = () => {
    return JSON.parse(localStorage.getItem('carrito')) || []
}

const guardarCarritoStorage = listado => {
    if (listado.length) localStorage.setItem('carrito', JSON.stringify(listado))
    else localStorage.removeItem('carrito')
}

// ------------  reducer carrito ---------------
const carritoReducerIni = {
    listado: leerCarritoStorage()
}

export const carritoReducer = (state = carritoReducerIni, action) => {
    console.log('REDUCER -> carritoReducer', state, action)

    let listado
    let prod
    let index

    switch (action.type) {
        case SET_CARRITO:
            listado = action.listado
            guardarCarritoStorage(listado)
            return { ...state, listado }

        case ADD_PROD_CARRITO:
            listado = [...state.listado]
            listado.push({ ...action.producto, cantidad: 1 })
            guardarCarritoStorage(listado)
            return { ...state, listado }

        case INC_CANT_PROD_CARRITO:
            listado = [...state.listado]
            prod = { ...listado.find(p => p.id === action.id) }

            prod.cantidad += action.paso

            index = listado.findIndex(p => p.id === action.id)
            listado.splice(index, 1, prod)

            guardarCarritoStorage(listado)
            return { ...state, listado }


        case BORRAR_PROD_CARRITO:
            listado = [...state.listado]
            index = listado.findIndex(p => p.id === action.id)
            listado.splice(index, 1)

            guardarCarritoStorage(listado)
            return { ...state, listado }

        default:
            return state
    }
}

// ------------  reducer búsqueda ---------------
const busquedaReducerIni = {
    texto: '',
    enable: false
}

export const busquedaReducer = (state = busquedaReducerIni, action) => {
    console.log('REDUCER -> busquedaReducer', state, action)

    switch (action.type) {
        case BUSQUEDA_ENABLE:
            return { ...state, enable: action.enable }

        case SET_TEXTO:
            return { ...state, texto: action.texto }

        default:
            return state
    }
}
