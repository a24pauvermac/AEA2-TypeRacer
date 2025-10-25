# Type Racer Royale

Un juego de escritura multijugador desarrollado con Vue.js y Socket.IO.

## Estructura del Proyecto

```
prototipus1/
├── frontend/          # Aplicación Vue.js
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.vue
│   ├── package.json
│   └── vite.config.js
├── backend/           # Servidor Socket.IO
│   ├── servidor.js
│   ├── package.json
│   └── node_modules/
└── README.md
```

## Instalación y Ejecución

### Backend (Servidor)
```bash
cd backend
npm install
npm run dev
```

### Frontend (Cliente)
```bash
cd frontend
npm install
npm run dev
```

## Funcionalidades

- ✅ Conexión multijugador con Socket.IO
- ✅ Lobby con lista de jugadores en tiempo real
- ✅ Juego de escritura con teclado visual
- ✅ Validación de letras en tiempo real
- ✅ Gestión centralizada de comunicaciones

## Tecnologías

- **Frontend**: Vue.js 3, Vite
- **Backend**: Node.js, Express, Socket.IO
- **Comunicación**: WebSockets en tiempo real
