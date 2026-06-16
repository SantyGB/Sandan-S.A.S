# Frontend - AgendAI

Aplicación React moderna con Tailwind CSS para la plataforma AgendAI.

## 📦 Instalación

```bash
npm install
```

## 🚀 Desarrollo

```bash
npm run dev
```

## 🏗️ Build para Producción

```bash
npm run build
```

## 📁 Estructura de Carpetas

```
src/
├── assets/              # Imágenes y recursos
├── components/
│   ├── ui/             # Componentes atómicos
│   ├── layout/         # Layout global
│   └── seccion/        # Secciones de la página
├── context/            # Context API
├── hooks/              # Custom hooks
├── services/           # Servicios API
├── views/              # Páginas completas
├── App.jsx
├── main.jsx
└── index.css
```

## 🎨 Estilos

- **Tailwind CSS**: Framework de utilidad-first
- **Colores**: Paleta Zinc con acentos Indigo
- **Animaciones**: Fade-in y Scale-up personalizadas

## 🔧 Configuración

- **Vite**: Bundler rápido
- **React 18**: Última versión estable
- **ES Modules**: Importaciones modernas

## 📚 Componentes Principales

### App.jsx
Componente raíz que integra todo el layout

### Context
`AgendAIContext` gestiona el estado global de la aplicación

### Hooks
Custom hooks para lógica reutilizable

## 🚢 Deploy

Recomendado en:
- Vercel
- Netlify
- GitHub Pages
