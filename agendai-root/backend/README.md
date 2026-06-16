# Backend - AgendAI

API REST con Node.js y Express para AgendAI.

## 📦 Instalación

```bash
npm install
```

## 🚀 Desarrollo

```bash
npm run dev
```

## 🎯 Estructura

```
src/
├── config/          # Configuración (BD, variables)
├── controllers/     # Lógica de negocio
├── models/          # Esquemas MongoDB
├── routes/          # Rutas de la API
├── middlewares/     # Validaciones
└── services/        # Integraciones externas
```

## 🔗 Rutas API

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/logout` - Cerrar sesión

### Citas
- `GET /api/citas` - Obtener todas las citas
- `POST /api/citas` - Crear nueva cita
- `PUT /api/citas/:id` - Actualizar cita
- `DELETE /api/citas/:id` - Cancelar cita

## 🗄️ Modelos

### Usuario
```javascript
{
  nombre: String,
  correo: String (único),
  contraseña: String,
  negocio: String,
  sector: ['mecanica', 'medico', 'estetica'],
  createdAt: Date
}
```

### Cita
```javascript
{
  cliente: String,
  servicio: String,
  fecha: Date,
  hora: String,
  estado: ['Confirmado', 'Cancelado', 'Pendiente'],
  negocioId: ObjectId,
  createdAt: Date
}
```

## 🔐 Autenticación

- JWT (JSON Web Tokens)
- Bcrypt para encriptación de contraseñas

## 🤖 Integraciones

- **OpenAI**: Procesamiento de lenguaje natural
- **Twilio**: Envío de mensajes WhatsApp

## 📝 Variables de Entorno

Ver `.env.example` para todas las variables requeridas.

## 🚀 Deploy

Recomendado en:
- Heroku
- Railway
- Render
- AWS EC2
