import React from "react";

export default function ArchivadosPage({ volver }) {
return (
<section className="pantalla visible">
    <header className="header-seccion">
    <i className="bi bi-arrow-left" onClick={volver} /> <h2>Archivados</h2>
    </header>
    <p className="texto-archivados">
    Estos chats están archivados. Tocá para desarchivar.
    </p>
</section>
);
}
