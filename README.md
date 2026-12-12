# 🌳 CodeTree Coampany Website

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?style=flat&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white)

## 📋 Descripción del Proyecto

CodeTree es una empresa de tecnología innovadora dedicada a la creación de soluciones digitales de vanguardia. Este repositorio contiene el sitio web oficial de la compañía, actualmente en desarrollo. El sitio mostrará nuestros servicios, proyectos, equipo y proporcionará una plataforma para la interacción con clientes y cotizaciones.

### ✨ Características

- **Diseño moderno y responsivo** que se adapta a todos los dispositivos
- **Tema oscuro/claro** que sigue las preferencias del sistema del usuario
- **Indicador de progreso animado** para la página en construcción
- **Arquitectura modular de componentes** para fácil mantenimiento
- **Información de contacto** para comunicación directa



## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **Astro** | 7 | Genera las páginas como HTML estático |
| **TypeScript** | 6 | Lenguaje de programación principal |
| **React** | 19 | Partes interactivas (menú, formularios, animaciones) |
| **CSS Modules** | - | Estilos de cada componente |
| **React Icons** | 5 | Íconos |

## 📁 Estructura

| Carpeta | Contenido |
|---------|-----------|
| `src/pages/` | Una página `.astro` por dirección del sitio |
| `src/layouts/` | Plantilla común: cabecera, menú y pie de página |
| `src/views/` | Contenido de cada página (React) |
| `src/components/` | Componentes y secciones |
| `src/i18n/` | Español / inglés |
| `public/assets/` | Imágenes y videos |
| `server/` | API de métricas y acceso a `/admin` |

## 🚀 Cómo Ejecutar el Proyecto

### Requisitos Previos

- **Node.js** 22.23.4 o superior (se recomienda la versión 24)

### Instalación

```
git clone https://github.com/CodeTreeCompany/codetree_webpage
cd codetree_webpage
npm install
```

### Iniciar el servidor de desarrollo

```
npm run dev
```

`npm start` hace lo mismo. Abrir http://localhost:4321; la página se actualiza sola al guardar cambios.

### Métricas y `/admin`

Las visitas se guardan en PostgreSQL mediante una API pequeña (`server/`). Requiere Docker y un
archivo `.env` (ver `.env.example`).

```bash
npm run services
```

Luego abrir http://localhost:4321/admin. Cuentas, contraseñas y copias de seguridad: ver
[DEPLOY.md](DEPLOY.md). Para repetir el recorrido de bienvenida: http://localhost:4321/?tour

### Compilar para producción

```
npm run build
npm run preview
```

`build` revisa los tipos y crea el sitio en la carpeta `dist/`; `preview` lo muestra en el navegador.
Para publicarlo en el servidor, ver [DEPLOY.md](DEPLOY.md).

### Temas

**Automático según sistema:**

- Claro
- Oscuro

Usando:

**prefers-color-scheme**

### Proyecto Privado
No se aceptan contribuciones externas
Acceso restringido
Solo personal autorizado

## Contacto
Elmer Urbina → elmerurbina570@gmail.com
Holman Rugama → holmanrugama2006@gmail.com