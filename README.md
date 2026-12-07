# FitVal web

Web del gimnasio FitVal hecha con React + TypeScript + Vite. Los socios ven los planes y el horario de clases, y el personal crea y borra clases desde su panel.

**Web publicada:** https://fitval-elenanope.netlify.app (conectada con la API de Render: https://api-fitval-elenanope.onrender.com/api/v1)

> La API está en el plan gratis de Render: si lleva un rato sin uso, la primera carga puede tardar hasta un minuto.

Tecnologías: React, React Router, Redux Toolkit + RTK Query, React Hook Form + Zod, CSS Modules y Vitest + Testing Library.

## Cómo arrancarla

Necesitas Node.js 24.

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3001
```

Después, en dos terminales:

```bash
npm run api   # json-server con los datos de db.json, en http://localhost:3001
npm run dev   # la web, en http://localhost:5173
```

Si `db.json` se llena de pruebas, cópiale encima `db.initial.json`.

Usuarios de prueba:

| Correo | Contraseña | Rol |
| --- | --- | --- |
| staff@fitval.es | staff1234 | staff |
| lucia@gym.com | lucia1234 | socia |

## Otros comandos

```bash
npm run lint      # oxlint
npm run build     # comprueba los tipos y genera dist/
npx vitest run    # pasa los tests una vez
```

## Páginas

### Planes (`/`)

![Planes](docs/screenshots/plans.png)

### Horario buscando yoga (`/classes?activity=yoga`)

![Horario con yoga](docs/screenshots/classes-yoga.png)

### Detalle de una clase (`/classes/:id`)

![Detalle de una clase](docs/screenshots/class-detail.png)

### Entrar (`/login`)

![Login](docs/screenshots/login.png)

### Crear cuenta (`/register`)

![Registro](docs/screenshots/register.png)

### Panel del personal (`/staff`, solo staff)

![Panel del personal](docs/screenshots/staff-1.png)

![Panel del personal: lista de clases](docs/screenshots/staff-2.png)
