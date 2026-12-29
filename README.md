# Graffiti y patrimonio en el centro histórico de Bogotá

**Un lenguaje que dialoga**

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
| `js/config.js` | Datos de conexión con Firebase |
| `js/cuentas.js` | Usuarios y guardado, en línea o local |
| `firestore.rules` | Reglas de seguridad de la base de datos |
| `js/fotos-locales.js` | Copia de las fotos para exportar tarjetas al abrir con doble clic. En un servidor no se usa |
| `img/` | Fotos, collages y recortes de los muros |

## Cambios frecuentes

- **Textos, autoría, ubicación y capas:** `datos.js`. El inicio del archivo explica cada campo.
- **Preguntas de la tarjeta por grafiti** (mensajes, elementos, colores): campo `tarjeta` en `datos.js`.
- **Tipos de grafiti, emociones y opciones de patrimonio:** listas `TIPOS`, `SIENTE` y `FUTURO` en `js/app.js`.
  Agrega al final y no cambies el orden: los enlaces compartidos guardan el número de cada opción.
- **Agregar la pieza 6:** reemplaza `plantilla("G-06", …)` por un bloque como el de la pieza 1 y pon sus fotos en `img/`.
- **Enlace de Copiar enlace:** en tu propio dominio usa esa dirección. En local o en Claude usa `enlace`, al inicio de `datos.js`.

## Usuarios en línea con Firebase

Con `js/config.js` lleno, cada persona entra con su usuario y contraseña en cualquier equipo y encuentra su biblioteca.
Con `js/config.js` vacío, la guía funciona igual, pero todo queda en ese navegador.

1. Entra a https://console.firebase.google.com con tu cuenta de Google y crea un proyecto. Google Analytics no hace falta.
2. **Authentication** > Comenzar > Método de acceso > **Correo electrónico/contraseña** > Habilitar la primera opción > Guardar.
3. **Firestore Database** > Crear base de datos > modo de **producción**. La ubicación no se puede cambiar después.
4. En Firestore, pestaña **Reglas**: borra lo que haya, pega el contenido de `firestore.rules` y toca **Publicar**.
5. Engranaje > **Configuración del proyecto** > General > Tus apps > ícono **</>**. Registra la app, sin Hosting.
6. Copia `apiKey` y `projectId` en `js/config.js`, y sube el cambio a GitHub.

La contraseña la maneja Firebase: ni la guía ni el investigador pueden verla. No hay recuperación de contraseña.
Las respuestas están en Firestore, colección `usuarios`. Son datos personales: infórmalo en la tesis (Ley 1581 de 2012).

## Publicación

La guía está en https://ivanbermejom.github.io/Guia-grafiti-patrimonio-un-lenguaje-que-dialoga/

Con GitHub Pages, cada cambio que llega a la rama `main` actualiza la página en unos minutos.
Desde Visual Studio Code: Control de código fuente > escribe un mensaje > **Confirmar** > **Sincronizar cambios**.

El botón **Enviar** de la biblioteca abre el menú de compartir del equipo; si no lo tiene, ofrece WhatsApp, correo y copiar enlace.

Antes de publicar, confirma créditos y autorización de uso de las fotos.
