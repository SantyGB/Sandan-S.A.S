# 📋 AgendAI - Tu Recepcionista Virtual con IA

Proyecto completo de plataforma de agendamiento de citas con IA. Automatiza completamente las citas de tu negocio mediante entornos web y WhatsApp.

## 📁 Estructura del Proyecto

```
agendai-root/
├── frontend/                  # Aplicación React + Tailwind
│   ├── public/               
│   ├── src/
│   │   ├── assets/           # Imágenes y recursos estáticos
│   │   ├── components/       # Componentes React reutilizables
│   │   │   ├── ui/           # Componentes atómicos (Button, Input, Modal, Table, Badge)
│   │   │   ├── layout/       # Estructura global (Navbar, Footer, LoginModal)
│   │   │   └── seccion/      # Secciones (Hero, Mision, Demo, Beneficios, GestionCitas)
│   │   ├── context/          # Context API (AgendAIContext)
│   │   ├── hooks/            # Custom Hooks (useAgendAI, useAuth, useDemo, useCitas)
│   │   ├── services/         # Servicios de API
│   │   ├── views/            # Páginas completas
│   │   ├── App.jsx           # Componente principal
│   │   ├── main.jsx          # Punto de entrada
│   │   └── index.css         # Estilos globales
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── index.html
│   └── .env.local            # Variables de entorno
│
├── backend/                   # API Node.js + Express
│   ├── src/
│   │   ├── config/           # Configuración (BD, variables)
│   │   ├── controllers/      # Lógica de negocio (authController, citaController)
│   │   ├── models/           # Esquemas MongoDB (Usuario, Cita)
│   │   ├── routes/           # Rutas API (authRoutes, citasRoutes)
│   │   ├── middlewares/      # Validaciones (authMiddleware)
│   │   └── services/         # Integraciones externas (OpenAI, WhatsApp-Twilio)
│   ├── package.json
│   ├── server.js             # Punto de entrada
│   └── .env.example          # Variables de entorno ejemplo
│
└── shared/                   # Documentación y recursos compartidos
```

## 🚀 Quick Start

### Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

### Backend (Node.js)

```bash
cd backend
npm install
npm run dev
```

El servidor estará en [http://localhost:8000](http://localhost:8000)

## 📦 Componentes Frontend

### UI Components (`components/ui/`)
- **Button.jsx**: PrimaryButton, SecondaryButton, DangerButton, SuccessButton
- **Input.jsx**: TextInput, PasswordInput
- **Badge.jsx**: Badge, BadgeWithRing
- **Modal.jsx**: Modal reutilizable
- **Table.jsx**: Table, TableHead, TableBody, TableRow, TableCell

### Layout Components (`components/layout/`)
- **Navbar.jsx**: Barra de navegación responsiva
- **Footer.jsx**: Pie de página
- **LoginModal.jsx**: Modal de inicio de sesión

### Section Components (`components/seccion/`)
- **HeroSection.jsx**: Sección principal
- **MisionSection.jsx**: Información sobre la empresa
- **DemoSection.jsx**: Demo interactiva del asistente
- **BeneficiosSection.jsx**: Beneficios del servicio
- **GestionCitasSection.jsx**: Tabla de citas agendadas

## 🎯 Context API

**AgendAIContext** centraliza el estado global:
- Estados de autenticación
- Datos del sector activo
- Lista de citas
- Configuración del demo

## 🪝 Custom Hooks

- **useAuth()**: Maneja lógica de autenticación
- **useDemo()**: Maneja la lógica del demo interactivo
- **useCitas()**: Accede a la lista de citas

## ⚙️ Backend - Estructura

### Modelos
- **Usuario**: Datos del negocio y autenticación
- **Cita**: Información de citas agendadas

### Controllers
- **authController**: Login, registro, autenticación
- **citaController**: CRUD de citas

### Services
- **openaiService**: Procesamiento de IA
- **whatsappService**: Integración con Twilio

## 🔐 Variables de Entorno

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=AgendAI
```

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/agendai
JWT_SECRET=tu_clave_secreta
OPENAI_API_KEY=sk-...
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+1...
PORT=8000
NODE_ENV=development
```

## 🛠️ Próximos Pasos

1. ✅ Estructura de carpetas creada
2. ✅ Componentes React separados
3. ✅ Context API configurado
4. ⏳ Conectar backend con MongoDB
5. ⏳ Integración con OpenAI
6. ⏳ Integración con Twilio (WhatsApp)
7. ⏳ Sistema de autenticación JWT
8. ⏳ Deploy en producción

## 📝 Notas

- Usa Tailwind CSS para estilos
- Componentes pequeños y reutilizables
- State management con Context API
- Sigue la estructura modular propuesta

---

**Desarrollado con ❤️ para automatizar tu negocio**
