# Respuestas: FitVal web

## Pregunta 1
En `/lo-que-sea` se ve la web ("Hola, FitVal"), porque `_redirects` hace que Netlify sirva `index.html`. Sin `_redirects`, Netlify daría un error 404, porque esas rutas solo existen en el JavaScript del navegador.

## Pregunta 2
El `setTimeout` seguiría ejecutándose después de salir de la página: a los 5 segundos, intentaría hacer `setSlow(true)` en un componente que no existe.

## Pregunta 3: 
Al recargar, el texto sigue en el buscador porque está guardado en la URL. Al ir atrás, vuelves a las búsquedas anteriores, una por cada letra escrita. Si fuera un useState, al recargar se perdería y al ir atrás te sacaría de la página.

## Pregunta 4: 
La segunda vez no sale ninguna petición. RTK Query guarda cada respuesta en caché según el texto buscado ("s", "sp"...).

## Pregunta 5
Después de recargar sí sigo dentro. En localStorage se encuentra el token guardado, pero no le serviría a una API de verdad porque es un texto inventado y sin firma: cualquiera podría escribir `token-fake-1` y hacerse pasar por staff.