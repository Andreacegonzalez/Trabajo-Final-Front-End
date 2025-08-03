import React, { useState, useCallback } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import ChatsPage from "./ChatsPage.jsx";
import ArchivadosPage from "./ArchivadosPage.jsx";
import ChatAbierto from "./ChatAbierto.jsx";
import NovedadesPage from "./NovedadesPage.jsx";
import LlamadasPage from "./LlamadasPage.jsx";
import HerramientasPage from "./HerramientasPage.jsx";
import AjustesPage from "./AjustesPage.jsx";
import "../styles.css";


export default function App() {
  const [chatActivo, setChatActivo] = useState(null);
  const [inputMensaje, setInputMensaje] = useState("");
  const [mensajes, setMensajes] = useState({
    'Estrella Culona': [
      { from: 'other', text: '¿Viste que salí en la tapa de la revista?', hora: '23:20' },
      { from: 'self', text: '¡Re copado loco, felicitaciones!', hora: '23:21' },
      { from: 'other', text: 'Sí, fijate: https://tragaluz.falso/link', hora: '23:22' },
      { from: 'self', text: 'Jajaja sos un crack total', hora: '23:23' }
    ],
    'Batatita': [
      { from: 'other', text: 'Che flaco, aparecí en la tele ayer jaja', hora: '22:58' },
      { from: 'self', text: '¡No me digas boludo! ¿En serio?', hora: '22:59' },
      { from: 'other', text: 'Posta, mirá esta nota: https://viapais.com.ar/informacion-general/la-insolita-historia-del-cientifico-del-conicet-y-la-batata-marina-que-se-hizo-viral/', hora: '23:00' },
      { from: 'self', text: 'Buenísimo, a festejar con unas birras', hora: '23:01' }
    ],
    'Marquitos': [
      { from: 'other', text: 'Extraño tus asados y tus chistes malos', hora: '22:30' },
      { from: 'self', text: 'Y yo extraño tus chistes peor todavía jaja', hora: '22:31' },
      { from: 'other', text: 'Este finde armamos un asado tranqui', hora: '22:32' },
      { from: 'self', text: 'Dale Marquitos, contá conmigo', hora: '22:33' }
    ],
    'BE': [
      { from: 'other', text: 'Confirmado el recital en Córdoba 🇦🇷', hora: '21:15' },
      { from: 'self', text: 'Alta emoción, ya tengo entradas', hora: '21:16' },
      { from: 'other', text: 'Acá el link trucho: https://tour.cba/fake', hora: '21:17' },
      { from: 'self', text: 'Listo, voy con la banda completa', hora: '21:18' }
    ],
    'Papá': [
      { from: 'other', text: 'Pasá a buscar la comida que hace mamá', hora: '19:45' },
      { from: 'self', text: 'Dale viejo, voy en un rato', hora: '19:46' },
      { from: 'other', text: 'Está todo en la heladera', hora: '19:47' },
      { from: 'self', text: 'Sos lo más, papá, te amo!', hora: '19:48' }
    ],
    'Mi amor ❤️': [
      { from: 'other', text: 'Cómo vas con el parcial de mates?', hora: '19:00' },
      { from: 'self', text: 'Me está matando, re difícil', hora: '19:01' },
      { from: 'other', text: 'Te paso unos apuntes: https://apuntes.falso/link', hora: '19:02' },
      { from: 'self', text: 'Gracias mi vida, sos mi salvavidas', hora: '19:03' }
    ],
    'Pepito': [
      { from: 'other', text: 'No sé Rick, me late que es chamuyo', hora: '18:30' },
      { from: 'self', text: 'Jajaja decís cualquiera flaco', hora: '18:31' },
      { from: 'other', text: 'Mirá esta nota: https://www.infobae.com/america/ciencia-america/2025/08/01/las-20-fotos-mas-sorprendentes-de-la-expedicion-al-fondo-marino-de-los-cientificos-del-conicet/', hora: '18:32' },
      { from: 'self', text: 'Buenísimo, me sacaste una carcajada', hora: '18:33' }
    ],
    'Mamá': [
      { from: 'other', text: 'Abrí la heladera, dejé viandas para la semana', hora: '17:45' },
      { from: 'self', text: 'Gracias maaaaaaa!', hora: '17:46' },
      { from: 'other', text: 'Calentá y comela tranqui', hora: '17:47' },
      { from: 'self', text: 'Sos la mejor chef del mundo', hora: '17:48' }
    ]
  });

const contactos = [
    { nombre: 'Estrella Culona', imagen: 'contacto9.jpeg', hora: '23:20' },
    { nombre: 'Batatita', imagen: 'contacto10.png', hora: '22:58' },
    { nombre: 'Marquitos', imagen: 'contacto3.jpeg', hora: '22:30' },
    { nombre: 'BE', imagen: 'contacto4.jpeg', hora: '21:15' },
    { nombre: 'Papá', imagen: 'contacto6.jpeg', hora: '19:45' },
    { nombre: 'Mi amor ❤️', imagen: 'contacto7.jpeg', hora: '19:00' },
    { nombre: 'Pepito', imagen: 'contacto8.jpeg', hora: '18:30' },
    { nombre: 'Mamá', imagen: 'contacto5.jpeg', hora: '17:45' }
  ];

 // Hook de navegación
  const navigate = useNavigate();
  
  // Abre el chat y navega a la ruta correcta
  const abrirChat = useCallback(nombre => {
    setChatActivo(nombre);
    navigate(`/chat/${encodeURIComponent(nombre)}`);
  }, [navigate]);

  // Abre la sección archivados
  const abrirArchivados = useCallback(() => {
    navigate("/archivados");
  }, [navigate]);

  // Genera una hora random para mensajes nuevos
  const generarHoraAleatoria = () => {
    const horas = Math.floor(Math.random() * 24);
    const minutos = Math.floor(Math.random() * 60);
    return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
  };

  // Envía mensaje
  const enviarMensaje = useCallback(() => {
    if (!inputMensaje.trim() || !chatActivo) return;
    const horaAleatoria = generarHoraAleatoria();
    setMensajes(prev => ({
      ...prev,
      [chatActivo]: [...prev[chatActivo], { from: "self", text: inputMensaje, hora: horaAleatoria }]
    }));
    setInputMensaje("");
  }, [inputMensaje, chatActivo]);

  return (
    <div className="App">
      <header>
        <div className="header-left"><i className="bi bi-three-dots" /></div>
        <div className="header-icons"><i className="bi bi-camera-video" /><i className="bi bi-plus-circle" /></div>
      </header>

      <Routes>
        {/* Página principal de chats */}
        <Route
          path="/"
          element={
            <ChatsPage
              contactos={contactos}
              mensajes={mensajes}
              abrirChat={abrirChat}
              abrirArchivados={abrirArchivados}
            />
          }
        />
        {/* Archivados */}
        <Route
          path="/archivados"
          element={
            <ArchivadosPage
              volver={() => navigate("/")}
            />
          }
        />
        {/* Chat abierto, usando el nombre del chat como parámetro */}
        <Route
          path="/chat/:nombre"
          element={
            <ChatAbierto
              contactos={contactos}
              mensajes={mensajes}
              inputMensaje={inputMensaje}
              setInputMensaje={setInputMensaje}
              enviarMensaje={enviarMensaje}
              volver={() => navigate("/")}
              setChatActivo={setChatActivo}
            />
          }
        />
        <Route 
          path="/novedades"
          element={<NovedadesPage />} />
        <Route 
          path="/llamadas" 
            element={<LlamadasPage />} />
        <Route 
          path="/herramientas" 
            element={<HerramientasPage />} />
        <Route 
          path="/ajustes" 
            element={<AjustesPage />} />
      </Routes>

      <footer>
  {[
    { id: "/novedades", icono: "bi-circle", texto: "Novedades" },
    { id: "/llamadas", icono: "bi-telephone", texto: "Llamadas" },
    { id: "/herramientas", icono: "bi-shop", texto: "Herramientas" },
    { id: "/", icono: "bi-chat-dots", texto: "Chats" },
    { id: "/archivados", icono: "bi-archive", texto: "Archivados" },
    { id: "/ajustes", icono: "bi-gear", texto: "Ajustes" }
  ].map(b => (
    <a
      key={b.id}
      onClick={() => {
        navigate(b.id);
        setChatActivo(null);
      }}
      className={window.location.pathname === b.id ? "activo" : ""}
    >
      <i className={`bi ${b.icono}`} />
      {b.texto}
    </a>
  ))}
      </footer>
    </div>
  );
}