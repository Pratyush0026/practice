import React from "react";
import ReactDOM from 'react-dom'
import "./Modal.css"

const Modal = ({onClose})=>{
    return ReactDOM.createPortal(
        <div className="modal">
            <h2>This is a Modal</h2>
            <button onClick={onClose}>close modal</button>
        </div>,
        document.getElementById('modal-root')

    )
}

export default Modal