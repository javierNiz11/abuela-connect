# Abuela Connect

Una aplicación de videollamadas simplificada diseñada para personas mayores.

## Estructura del Proyecto

El proyecto está dividido en dos carpetas principales:

- **client**: El frontend de la aplicación (React + Vite + Tailwind CSS).
- **server**: El servidor backend (Node.js + Socket.io) para la señalización de WebRTC.

## Requisitos

- Node.js (versión 18 o superior recomendada)
- npm (normalmente viene con Node.js)

## Cómo Ejecutar el Proyecto

Necesitarás abrir dos terminales para ejecutar tanto el cliente como el servidor simultáneamente.

### 1. Servidor (Backend)

En la primera terminal:

```bash
cd server
npm install  # Solo la primera vez
npm start
```

El servidor correrá en el puerto 5000 (o el que se configure).

### 2. Cliente (Frontend)

En la segunda terminal:

```bash
cd client
npm install  # Solo la primera vez
npm run dev
```

La aplicación estará disponible típicamente en `http://localhost:5173`.

## Testing Local

Para probar la videollamada localmente:
1. Abre `http://localhost:5173` en una pestaña del navegador (serás el "Usuario A").
2. Abre la misma URL en otra pestaña o ventana de incógnito (serás el "Usuario B").
3. Intenta realizar una llamada entre las dos pestañas.

## Subir a GitHub

Para subir este proyecto a tu repositorio de GitHub (`javierniz11/abuela-connect`):

1. Crea un **nuevo repositorio vacío** en GitHub con el nombre `abuela-connect`.
2. Ejecuta los siguientes comandos en la terminal (desde la carpeta raíz `abuela-connect`):

```bash
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/javierniz11/abuela-connect.git
git push -u origin main
```
