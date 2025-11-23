import { configureStore } from "@reduxjs/toolkit";
import { busquedaReducer, carritoReducer, productosReducer } from "./reducers";
import { actualizarProductoApi, borrarProductoApi, guardarProductoApi, obtenerProductosApi } from "./middlewares";

export const store = configureStore({
    reducer: {
        productos: productosReducer,
        carrito: carritoReducer,
        busqueda: busquedaReducer
    },
    middleware: () => [obtenerProductosApi, guardarProductoApi, actualizarProductoApi, borrarProductoApi],
    devTools: true
})