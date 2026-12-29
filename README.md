# Graffiti y patrimonio en el centro de Bogotá

Guía visual interactiva en cuatro pasos: mapa, composición sonora, cortinilla y lectura con tarjeta de recuerdo.
Proyecto de grado de Iván Andrés Bermejo Merchán, Diseño Gráfico, Fundación Universitaria Los Libertadores.

HTML, CSS y JavaScript sin dependencias: no hay que instalar ni compilar nada.

## Abrirla en Visual Studio Code

1. Archivo > Abrir carpeta y elige esta carpeta.
2. Instala la extensión **Live Server**.
3. Clic derecho en `index.html` > **Open with Live Server**.

También abre con doble clic en `index.html`.

## Estructura

| Archivo | Qué contiene |
| --- | --- |
| `index.html` | Esqueleto de la página |
| `css/estilos.css` | Todos los estilos, con los cortes para tablet y celular |
| `datos.js` | Contenido de cada grafiti: **es el archivo que más vas a editar** |
| `js/app.js` | Mapa, pasos, tarjetas y biblioteca |
| `js/cuentas.js` | Usuarios y guardado |
| `js/fotos-locales.js` | Copia de las fotos para exportar tarjetas al abrir con doble clic. En un servidor no se usa |
| `img/` | Fotos, collages y recortes de los muros |

## Cambios frecuentes

- **Textos, autoría, ubicación y capas:** `datos.js`. El inicio del archivo explica cada campo.
- **Preguntas de la tarjeta por grafiti** (mensajes, elementos, colores): campo `tarjeta` en `datos.js`.
- **Tipos de grafiti, emociones y opciones de patrimonio:** listas `TIPOS`, `SIENTE` y `FUTURO` en `js/app.js`.
  Agrega al final y no cambies el orden: los enlaces compartidos guardan el número de cada opción.
- **Agregar la pieza 6:** reemplaza `plantilla("G-06", …)` por un bloque como el de la pieza 1 y pon sus fotos en `img/`.
- **Enlace de Copiar enlace:** en tu propio dominio usa esa dirección. En local o en Claude usa `enlace`, al inicio de `datos.js`.

## Usuarios: qué hace y qué no

Cada acción se guarda sola en el navegador del visitante (`localStorage`). La sesión sigue abierta al recargar.
La cuenta **no** pasa a otro equipo o navegador, y se pierde si se borran los datos del navegador.

Para cuentas reales (Firebase, Supabase o una API propia) se reescribe solo `js/cuentas.js` con las mismas funciones;
el inicio de ese archivo las describe. En ese caso se necesita política de tratamiento de datos personales (Ley 1581 de 2012).

## Publicarla en internet

Con GitHub Pages: sube esta carpeta a un repositorio y activa Settings > Pages > Deploy from a branch.
En celulares, y con dirección `https`, aparece además el botón **Enviar**, que abre WhatsApp, correo y demás.

Antes de publicar, confirma créditos y autorización de uso de las fotos.
