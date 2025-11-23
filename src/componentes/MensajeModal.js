import { useCallback, useEffect, useState } from "react";

import { Modal } from 'react-bootstrap'


export function MensajeModal(props) {
    const { texto, tipo, timer } = props.mensaje
    const { accionClose } = props

    const [show, setShow] = useState(false);

    const handleClose = () => { 
        setShow(false) 
        accionClose()
    }

    const handleCloseCb = useCallback(handleClose, [handleClose])

    useEffect(() => {
        console.log('useEffect -> MensajeModal')
        setShow(texto? true : false)
        if(timer) {
            setTimeout(handleCloseCb, timer)
        }
    },[texto, timer, handleCloseCb])

    return (
        <Modal animation={false} show={show} onHide={!timer? handleClose : () => {}}>
            <Modal.Header  className={"alert alert-"+tipo+" m-0 p-4"} closeButton={!timer}>
                <h3 className="m-auto">{texto}</h3>
            </Modal.Header>
       </Modal>
    )
}