# 📖 Instrucciones para levantar el proyecto SurfSpot

Este proyecto contiene:

- **Frontend** en React con Vite (**sin Docker**)
- **Backend** en PHP con Apache y Xdebug usando **Docker Compose**
  (ubicado en `/back`)
- **Base de datos** MySQL con administración vía phpMyAdmin

---

## 🔵 Frontend (React + Vite)

1.  Ir al directorio del frontend:

```bash
cd front
```

2.  Instalar las dependencias:

```bash
npm install
```

3.  Levantar el servidor de desarrollo:

```bash
npm run dev
```

> La aplicación se abrirá en <http://localhost:5173>

⚠️ Si React utiliza otro puerto distinto (por ejemplo 5174), hay que ir
al **backend** y modificar en el archivo `cors.php` el puerto permitido.

---

## 🟠 Backend (PHP + Apache + Xdebug con Docker Compose)

1.  Ir al directorio del backend:

```bash
cd back
```

2.  Levantar los contenedores:

```bash
docker-compose up --build -d
```

> El backend estará disponible en <http://localhost:8081>, según la
> configuración de `docker-compose.yml`.

---

## 🟢 Base de datos (MySQL + phpMyAdmin)

1.  Acceder a phpMyAdmin en:
    <http://localhost:8000>

2.  Credenciales de acceso:

- **Servidor:** `surfspot-db`
- **Usuario:** `usuario`
- **Contraseña:** `abc123.`

3.  La base de datos por defecto se llama:

    surfSpot

4.  Si es la primera vez que montas el proyecto, importa el fichero
    `.sql` con el esquema y los datos de la base de datos:

- Entra en phpMyAdmin
- Selecciona la base de datos `surfSpot`
- Ve a la pestaña **"Importar"**
- Elige el archivo `surfspot.sql` que está en la carpeta **database**
- Pulsa **"Continuar"**

---

## ✅ Requisitos

- Node.js y npm (para el frontend)
- Docker y Docker Compose (para el backend y la base de datos)
