# Respuestas: FitVal web

## Pregunta 1
En `/lo-que-sea` se ve la web ("Hola, FitVal"), porque `_redirects` hace que Netlify sirva `index.html`. Sin `_redirects`, Netlify daría un error 404, porque esas rutas solo existen en el JavaScript del navegador.

## Pregunta 2
El `setTimeout` seguiría ejecutándose después de salir de la página: a los 5 segundos, intentaría hacer `setSlow(true)` en un componente que no existe.

## Pregunta 3 
Al recargar, el texto sigue en el buscador porque está guardado en la URL. Al ir atrás, vuelves a las búsquedas anteriores, una por cada letra escrita. Si fuera un useState, al recargar se perdería y al ir atrás te sacaría de la página.

## Pregunta 4
La segunda vez no sale ninguna petición. RTK Query guarda cada respuesta en caché según el texto buscado ("s", "sp"...).

## Pregunta 5
Después de recargar sí sigo dentro. En localStorage se encuentra el token guardado, pero no le serviría a una API de verdad porque es un texto inventado y sin firma: cualquiera podría escribir `token-fake-1` y hacerse pasar por staff.
## Pregunta 6
Sí, el curl borra el Crossfit.
ProtectedRoute solo oculta la pantalla en el navegador; no impide llamar a la API directamente. 

Quien tiene que proteger las clases de verdad es la API, comprobando el token y el rol en cada petición.

## Pregunta 7
Lo hace RTK Query. getClasses marca sus datos con providesTags: ["Class"], y createClass tiene invalidatesTags: ["Class"]. Al crear una clase, RTK Query sabe que los datos marcados con "Class" están desactualizados y vuelve a pedir el horario, así que la tabla y /classes se actualizan.

## Pregunta 8
`Access to fetch at 'http://localhost:3000/api/v1/plans' from origin 'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`

Sí, la API recibe la petición y responde 200 (se ve en la consola de NestJS), pero en la pestaña Red la petición sale como error de CORS. La bloquea el navegador: la web está en otro origen (otro puerto) y la respuesta no tiene la cabecera `Access-Control-Allow-Origin`. 

Con Postman funciona porque no es un navegador y no aplica CORS.

## Pregunta 9
El token lleva dentro `sub` (id de usuario), `iat` (cuándo se creó) y `exp` (cuándo caduca). 

No lleva el rol, porque mi `login` solo firma `{ sub }`. Por eso hace falta `GET /auth/me`: la web necesita el correo y el rol para la cabecera y para `ProtectedRoute`, y la API los saca de la base de datos con el id del token. Así el rol siempre está actualizado.

## Diario de errores

| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| Todas las peticiones daban 404 | Mi API usa versiones (`enableVersioning`, versión 1 por defecto): las rutas son `/api/v1/...` | `VITE_API_URL=http://localhost:3000/api/v1` en `.env` y `.env.example` | Sin IA |
| Buscar "yoga" daba las 7 clases | Mi controlador lee `@Query('activity')`, no `activity:contains` | `getClasses` en `api.ts`: `?activity=` | "Mi web pide `GET /api/v1/classes?activity:contains=yoga` y mi API responde 200 con las 7 clases, sin filtrar. ¿Por qué no filtra? Explícame el porqué antes del código." Bien a la primera |
| El login daba "Error 404" | Mi API no tiene `GET /users`. El login es `POST /auth/login` y devuelve `{ accessToken }` | `authService.ts`: POST con el body en JSON; 401 → "Correo o contraseña incorrectos." | Sin IA |
| Después de entrar no se sabía quién era | `/me` en mi API es `GET /auth/me` con `Authorization: Bearer` | `getMe` en `api.ts`: `query: () => "/auth/me"`, sin `transformResponse` | "Después del login, mi web pide `GET /api/v1/users/5` para saber quién soy y da 404. Mi API tiene `GET /auth/me` con `AuthGuard`. ¿Cómo lo cambio para usar `/auth/me`?" Bien a la primera |
| Crear cuenta daba 404 / 400 `property role should not exist` | La ruta es `POST /auth/register` y el `RegisterDto` solo acepta `email` y `password` (`forbidNonWhitelisted`) | `register` en `api.ts`: url `/auth/register` y sin `role` | "Al registrarme, `POST /api/v1/users` da 404, y con `/auth/register` da 400 `property role should not exist`. ¿Por qué falla?" Bien a la primera |
| Crear clase daba 400 `property trainerName should not exist` | El `CreateClassDto` no tiene `trainerName`: el nombre lo saca la API con un JOIN | `CreateClassForm.tsx` y `NewGymClass` en `types.ts`: sin `trainerName` | Sin IA |
| Nada fallaba, pero los tipos mentían | La API devuelve los `id` como número | `types.ts`: `id: number`; `deleteClass` recibe `number` | "En `types.ts` los `id` son `string`, pero en Red la API devuelve `"id": 2`. Te paso `types.ts` y `gym-class.ts`. ¿Qué cambio para que los tipos sean los que tienen que ser? ¿Tengo que cambiar algo más?" Bien a la primera: el build marcó `deleteClass` en `StaffPage` y lo cambié a `number` |