import React from "react";

export default function ChatsPage({ contactos, mensajes, abrirChat, abrirArchivados }) {
return (
<main>
    <section className="chat-header">
    <h1>Chats</h1>
    <div className="search-bar">
        <i className="bi bi-search" />
        <input type="text" placeholder="Buscar chats o contactos..." />
    </div>
    </section>

    <section className="archivados" onClick={abrirArchivados}>
    <i className="bi bi-archive" />
    <span>Archivados</span>
    </section>

    <section className="chat-list">
    {contactos.map(c => (
        <div key={c.nombre} className="chat-item" onClick={() => abrirChat(c.nombre)}>
        <div className="chat-info">
            <img src={`/imagenes/${c.imagen}`} alt={c.nombre} />
            <div className="chat-text">
            <strong>{c.nombre}</strong>
            <span>{mensajes[c.nombre].slice(-1)[0].text}</span>
            </div>
        </div>
        <div className="chat-time">{c.hora}</div>
        </div>
    ))}
    </section>
</main>
);
}
