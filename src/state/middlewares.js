import { ACTUALIZAR_PROD, BORRAR_PROD, GET_PRODS, GUARDAR_PROD } from "./types"

import * as servicioProductos from "../servicios/productos"


export const obtenerProductosApi = store => next => async action => {
    console.log('MIDDLEWARE obtenerProductoApi', store, next, action, new Date().toLocaleString())

    if(action.type === GET_PRODS) {
        const productos = await servicioProductos.obtener()
        action.productos = productos
    }
    next(action)
}

export const guardarProductoApi = store => next => async action => {
    console.log('MIDDLEWARE guardarProductoApi', store, next, action, new Date().toLocaleString())

    if(action.type === GUARDAR_PROD) {
        const producto = await servicioProductos.guardar(action.producto)
        action.producto = producto
    }
    next(action)
}

export const actualizarProductoApi = store => next => async action => {
    console.log('MIDDLEWARE actualizarProductoApi', store, next, action, new Date().toLocaleString())

    if(action.type === ACTUALIZAR_PROD) {
        const producto = await servicioProductos.actualizar(action.id, action.producto)
        action.producto = producto
    }
    next(action)
}

export const borrarProductoApi = store => next => async action => {
    console.log('MIDDLEWARE borrarProductoApi', store, next, action, new Date().toLocaleString())

    if(action.type === BORRAR_PROD) {
        const producto = await servicioProductos.borrar(action.id)
        action.producto = producto
    }
    next(action)
}