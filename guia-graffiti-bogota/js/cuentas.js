/* CUENTAS · usuarios y guardado del recorrido.

   Hoy todo vive en este navegador (localStorage): sirve para el prototipo y las pruebas de la tesis,
   pero la cuenta NO viaja a otro equipo y no protege datos sensibles.

   Para usar un servidor (Firebase, Supabase, una API propia) basta con reescribir este archivo
   conservando las mismas funciones. Todas devuelven promesas, así que app.js no cambia.

     CUENTAS.sesion()                     -> {id, nombre, datos} o null
     CUENTAS.crear(nombre, clave, datos)  -> {id, nombre, datos}   (falla con Error si ya existe)
     CUENTAS.entrar(nombre, clave)        -> {id, nombre, datos}   (falla con Error si no coincide)
     CUENTAS.guardar(id, datos)           -> true o false
     CUENTAS.salir()
     CUENTAS.borrar(id)
*/
window.CUENTAS = (function () {
  "use strict";
  var LLAVE = "guia-cuentas-v1", ACTIVA = "guia-sesion-v1";

  function leer() { try { return JSON.parse(localStorage.getItem(LLAVE)) || {}; } catch (e) { return {}; } }
  function escribir(c) { try { localStorage.setItem(LLAVE, JSON.stringify(c)); return true; } catch (e) { return false; } }
  function recordar(id) { try { id ? localStorage.setItem(ACTIVA, id) : localStorage.removeItem(ACTIVA); } catch (e) {} }
  function idDe(nombre) { return "u:" + nombre.trim().toLowerCase(); }
  function publico(id, u) { return { id: id, nombre: u.nombre, datos: u.datos || {} }; }
  /* La contraseña no se guarda: solo su resumen con sal. */
  function resumen(clave, sal) {
    var txt = sal + "|" + clave;
    if (window.crypto && crypto.subtle && window.TextEncoder)
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(txt)).then(function (b) {
        return "s:" + Array.prototype.map.call(new Uint8Array(b), function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
      });
    var h = 2166136261;
    for (var i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Promise.resolve("f:" + (h >>> 0).toString(16));
  }

  return {
    sesion: function () {
      var id = null; try { id = localStorage.getItem(ACTIVA); } catch (e) {}
      var u = id && leer()[id];
      return Promise.resolve(u ? publico(id, u) : null);
    },
    crear: function (nombre, clave, datos) {
      var id = idDe(nombre), sal = String(Math.random()).slice(2);
      if (leer()[id]) return Promise.reject(new Error("Ese usuario ya existe en este navegador. Toca Ya tengo una cuenta."));
      return resumen(clave, sal).then(function (h) {
        var c = leer(); c[id] = { nombre: nombre.trim(), sal: sal, hash: h, datos: datos || {} };
        if (!escribir(c)) throw new Error("Este navegador no permite guardar. Puedes seguir sin cuenta.");
        recordar(id); return publico(id, c[id]);
      });
    },
    entrar: function (nombre, clave) {
      var id = idDe(nombre), u = leer()[id], mal = "Usuario o contraseña incorrectos.";
      if (!u) return Promise.reject(new Error(mal));
      return resumen(clave, u.sal).then(function (h) {
        if (u.hash !== h) throw new Error(mal);
        recordar(id); return publico(id, u);
      });
    },
    guardar: function (id, datos) {
      var c = leer(); if (!c[id]) return Promise.resolve(false);
      c[id].datos = datos; return Promise.resolve(escribir(c));
    },
    salir: function () { recordar(null); return Promise.resolve(); },
    borrar: function (id) { var c = leer(); delete c[id]; recordar(null); return Promise.resolve(escribir(c)); }
  };
})();
