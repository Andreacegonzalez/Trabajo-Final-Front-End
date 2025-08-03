import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function ChatAbierto({
    contactos,
    mensajes,
    inputMensaje,
    setInputMensaje,
    enviarMensaje,
    volver,
    setChatActivo
}) {

const { nombre } = useParams();

useEffect(() => {
setChatActivo(nombre);
}, [nombre, setChatActivo]);

if (!mensajes[nombre]) {
return (
    <div className="pantalla pantalla-chat visible">
    <div className="chat-open-header">
        <i className="bi bi-arrow-left" onClick={volver} />
        <div className="chat-open-title">
        <strong>Chat no encontrado</strong>
        </div>
    </div>
    </div>
);
}

const contacto = contactos.find(c => c.nombre === nombre);

return (
<div className="pantalla pantalla-chat visible">
    <div className="chat-open-header">
    <i className="bi bi-arrow-left" onClick={volver} />
    <div className="chat-open-title">
        {contacto && (
        <img src={`/imagenes/${contacto.imagen}`} alt={nombre} />
        )}
        <div>
        <strong>{nombre}</strong>
        <span className="linea">En línea</span>
        </div>
    </div>
    <div className="chat-open-actions">
        <i className="bi bi-camera-video" />
        <i className="bi bi-plus-circle" />
    </div>
    </div>

    <div className="mensajes">
    {mensajes[nombre].map((msg, idx) => (
        <div
        key={idx}
        className={`mensaje ${
            msg.from === "self" ? "mensaje-propio" : "mensaje-ajeno"
        }`}
        >
        {msg.text} <span className="hora-mensaje">{msg.hora}</span>
        </div>
    ))}
    </div>

    <div className="input-chat">
    <i className="bi bi-plus-circle" />
    <i className="bi bi-mic-fill" />
    <input
        type="text"
        placeholder="Escribí tu mensaje acá"
        value={inputMensaje}
        onChange={e => setInputMensaje(e.target.value)}
        onKeyDown={e => e.key === "Enter" && enviarMensaje()}
    />
    <i className="bi bi-camera" />
    <button onClick={enviarMensaje}>
        <i className="bi bi-send-fill" />
    </button>
    </div>
</div>
);
}
