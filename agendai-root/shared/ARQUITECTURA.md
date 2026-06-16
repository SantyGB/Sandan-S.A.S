# 📚 Documentación de Arquitectura - AgendAI

## Visión General

AgendAI es una plataforma full-stack para automatizar el agendamiento de citas mediante IA. La arquitectura está diseñada para ser escalable, modular y fácil de mantener.

## 🏗️ Arquitectura de Capas

```
┌─────────────────────────────────────────┐
│       Frontend (React + Tailwind)       │
│  Components → Context → Hooks → App.jsx │
└─────────────────────────────────────────┘
                    ↕
         HTTP / REST API (Axios)
                    ↕
┌─────────────────────────────────────────┐
│     Backend (Node.js + Express)         │
│  Routes → Controllers → Services → DB   │
└─────────────────────────────────────────┘
                    ↕
┌─────────────────────────────────────────┐
│       Database (MongoDB)                │
│          Users & Appointments           │
└─────────────────────────────────────────┘
```

## 🎯 Flujo de Datos

### 1. Lado Cliente (Frontend)

```
Usuario Interactúa
        ↓
   Componente
        ↓
   useAgendAI() Hook
        ↓
  AgendAIContext
        ↓
   API Service
        ↓
   Backend API
```

### 2. Lado Servidor (Backend)

```
Request HTTP
        ↓
   authMiddleware
        ↓
   Routes
        ↓
   Controllers
        ↓
   Services (IA, WhatsApp)
        ↓
   MongoDB
        ↓
   Response JSON
```

## 📦 Componentes Clave

### Frontend
- **Presentational Components**: Button, Input, Badge, Modal, Table
- **Container Components**: Navbar, Footer, LoginModal
- **Section Components**: Hero, Mision, Demo, Beneficios, GestionCitas
- **Context**: Manejo de estado global
- **Hooks**: Lógica reutilizable

### Backend
- **Controllers**: Procesa lógica de negocio
- **Models**: Define estructura de datos
- **Routes**: Define endpoints de la API
- **Services**: Integraciones con terceros
- **Middlewares**: Validaciones y seguridad

## 🔄 Ciclo de Vida de una Cita

```
1. Cliente ingresa al chat (WhatsApp o Web)
        ↓
2. Mensaje es enviado a Backend
        ↓
3. OpenAI procesa el mensaje y entiende la solicitud
        ↓
4. Backend consulta disponibilidad en BD
        ↓
5. Si hay disponibilidad:
   - Se crea registro de Cita
   - Se confirma via WhatsApp
   - Frontend muestra actualización
        ↓
6. Admin ve cita en Dashboard (tabla de citas)
```

## 🔐 Seguridad

- JWT para autenticación
- Bcrypt para encriptación de contraseñas
- CORS configurado
- Variables de entorno para credenciales
- Validación de inputs en backend

## 🚀 Escalabilidad

- Componentes reutilizables
- Estado centralizado con Context
- Servicios desacoplados
- Modelo de datos normalizado
- Preparado para agregar más sectores

## 📈 Mejoras Futuras

1. Caché con Redis
2. Base de datos en replica (MongoDB Atlas)
3. Queue de jobs (Bull/RabbitMQ)
4. Notificaciones en tiempo real (WebSockets)
5. Analytics y reportes
6. Mobile app (React Native)
7. Integraciones adicionales (Google Calendar, Slack)

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | React 18, Tailwind CSS, Vite |
| Backend | Node.js, Express, MongoDB |
| IA | OpenAI GPT-4 |
| Comunicación | Twilio (WhatsApp) |
| Autenticación | JWT, Bcrypt |
| Deployment | Vercel (Frontend), Railway (Backend) |

---

**Documentación actualizada al 2026**
