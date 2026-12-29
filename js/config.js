/* CONEXIÓN CON LA BASE DE DATOS (Firebase)

   Pega aquí los dos datos de tu proyecto. Están en Firebase:
   Configuración del proyecto (el engranaje) > General > Tus apps > Configuración del SDK.

   Con los dos campos llenos, los usuarios se guardan en línea y abren su biblioteca en cualquier equipo.
   Vacíos, todo se guarda solo en el navegador de cada persona.

   Estos dos datos pueden ser públicos: identifican el proyecto, no dan acceso.
   Lo que protege la información son las reglas del archivo firestore.rules.
*/
window.CONEXION = {
  apiKey: "",
  projectId: ""
};
