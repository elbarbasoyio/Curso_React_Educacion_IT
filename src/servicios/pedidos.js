import axios from "axios"

const URL_API_PEDIDO = 'https://6626b1bfb625bf088c06652e.mockapi.io/api/pedidos/'


export async function enviar(pedido) {
    try {
        const { data:pedidoGuardado } = await axios.post(URL_API_PEDIDO, pedido)
        return pedidoGuardado
    }
    catch(error) {
        console.error('ERROR POST AXIOS:', error.message)
        return {}
    }
}
