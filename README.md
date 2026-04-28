# 🍄 TAREA 07: API REST CRUD con Autenticación JWT

Bienvenido a **Super Item Bros**, un sistema completo de backend y frontend desarrollado para la Tarea 07. 

## 📋 Contexto del Proyecto
El proyecto ha sido desarrollado bajo la temática libre de un **"Sistema de Inventario de Ítems / Power-Ups estilo Mario Bros"**. Permite registrar, actualizar, consultar y eliminar equipos/ítems, y está protegido con un sistema de usuarios.

---

## 🎯 Cumplimiento de Requerimientos Obligatorios

Este proyecto cumple al 100% con los requerimientos técnicos solicitados en la rúbrica:

### 1. Configuración del Entorno
- Desarrollado en **Node.js** utilizando gestor de paquetes `npm`.
- Se implementaron comandos personalizados en el `package.json` (`start`, `dev`) para iniciar el entorno completo de forma eficiente.
- **Estructura MVC limpia**: El código fuente del servidor se divide correctamente en `src/controllers`, `src/models`, `src/routes`, `src/middlewares` y `src/config`.

### 2. API REST con Express
Se construyó una API funcional con el framework Express que maneja el recurso principal (`equipos`) con los 5 métodos fundamentales (CRUD):
- `GET /api/equipos` - Listar todos los ítems.
- `GET /api/equipos/:id` - Buscar ítem por ID.
- `POST /api/equipos` - Crear nuevo ítem.
- `PUT /api/equipos/:id` - Actualizar información del ítem.
- `DELETE /api/equipos/:id` - Eliminar ítem.

### 3. Base de Datos MySQL + Sequelize
- Integración nativa con **MySQL** utilizando **Sequelize** como ORM.
- Definición formal de modelos:
  - **`Equipment`**: Recurso principal (ítems de inventario).
  - **`User`**: Modelo obligatorio para gestionar las credenciales de acceso.
- Se implementó la sincronización automática de tablas y estructuras usando `sequelize.sync({ alter: true })`.

### 4. Autenticación con JWT
- Sistema completo de rutas para gestión de usuarios: `/api/register` y `/api/login`.
- **Generación de Token**: Las contraseñas se encriptan con **Bcrypt** antes de guardarse, y el inicio de sesión exitoso devuelve un Token firmado con **jsonwebtoken**.
- **Protección de Rutas**: Los métodos de lectura (`GET`) son públicos, pero los procesos críticos (crear, editar o eliminar recursos) exigen autenticación estricta mediante Middleware.

### 5. Seguridad Básica
- **Middleware de validación:** Se desarrolló la función `authenticateToken` que rechaza peticiones sin credenciales.
- **Restricciones en Base de Datos:** Se establecieron reglas como `allowNull: false` para exigir datos obligatorios y `unique: true` para evitar correos duplicados.
- **CORS:** Habilitado globalmente para autorizar comunicaciones entre orígenes cruzados.
- **Prevención de SQL Injection y Manejo de Errores:** Uso adecuado de bloques `try/catch` en todos los controladores y mitigación de inyecciones SQL al delegar las consultas puramente a las funciones parametrizadas del ORM Sequelize.

---

## 🌟 Mejoras Propias (Características Extra)

Como indicaban las especificaciones, el alumno debía incorporar mejoras propias. Este proyecto destaca integrando las siguientes funcionalidades extra:

1. **Frontend React Interactivo (Gestor Visual):** Se creó un cliente completo en React (Vite) en la carpeta `/frontend` con temática de 8-bits. Este sistema permite hacer Login, Registrar usuarios y ejecutar todas las operaciones CRUD (crear, editar, eliminar) de forma 100% visual mediante Modales interactivos.
2. **Respuestas JSON Temáticas:** Toda la estructura de datos del backend devuelve propiedades estilizadas (`WORLD_STAGE`, `"¡NUEVO ITEM DESBLOQUEADO! 🌟"`) aportando gran creatividad y personalidad a la arquitectura técnica de la API.
3. **Buscador y Filtrado Dinámico:** La interfaz visual incorpora un sistema de búsqueda en tiempo real para filtrar el inventario.
4. **Campos Adicionales:** Se amplió el modelo principal para que maneje no solo el nombre, sino campos útiles como `tipo` y `estado` con sus valores predeterminados correspondientes.

---

## 🎮 Instrucciones de Ejecución

El proyecto ha sido optimizado para ejecutarse de manera simultánea (Backend y Frontend a la vez) con un solo comando.

### Pasos para iniciar:
1. Asegúrate de tener tu servidor MySQL (XAMPP) encendido y tu base de datos `tarea7_db` operativa.
2. Abre la terminal en la raíz del proyecto.
3. Ejecuta el comando de desarrollo maestro:
   ```bash
   npm run dev
   ```
4. Verás en la consola que Express iniciará en el **puerto 3006** y Vite (React) en el **puerto 5173**.
5. Abre tu navegador y dirígete a: `http://localhost:5173`. 
6. Regístrate o Inicia Sesión para comenzar a administrar el inventario.
