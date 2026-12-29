/* CUENTAS: usuarios y guardado del recorrido.

   Dos modos con las mismas funciones; app.js no nota la diferencia:
     En línea  si js/config.js tiene los datos de Firebase. La cuenta abre en cualquier equipo.
     Local     si están vacíos. Todo queda en este navegador.

     CUENTAS.nube                         -> true si guarda en línea
     CUENTAS.minimo                       -> letras mínimas de la contraseña
     CUENTAS.sesion()                     -> {id, nombre, datos, pendiente?} o null
     CUENTAS.crear(nombre, clave, datos)  -> {id, nombre, datos}
     CUENTAS.entrar(nombre, clave)        -> {id, nombre, datos}
     CUENTAS.guardar(id, datos)           -> true o false
     CUENTAS.traer(id)                    -> datos más recientes, o null
     CUENTAS.salir()
     CUENTAS.borrar(id)
*/
(function () {
  "use strict";
  function leer(llave) { try { return JSON.parse(localStorage.getItem(llave)); } catch (e) { return null; } }
  function escribir(llave, v) { try { v === null ? localStorage.removeItem(llave) : localStorage.setItem(llave, JSON.stringify(v)); return true; } catch (e) { return false; } }

  /* ───── Modo local ───── */
  var LLAVE = "guia-cuentas-v1", ACTIVA = "guia-sesion-v1";
  function todas() { return leer(LLAVE) || {}; }
  function recordar(id) { try { id ? localStorage.setItem(ACTIVA, id) : localStorage.removeItem(ACTIVA); } catch (e) {} }
  function idLocal(nombre) { return "u:" + nombre.trim().toLowerCase(); }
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
  var local = {
    nube: false, minimo: 4,
    sesion: function () {
      var id = null; try { id = localStorage.getItem(ACTIVA); } catch (e) {}
      var u = id && todas()[id];
      return Promise.resolve(u ? publico(id, u) : null);
    },
    crear: function (nombre, clave, datos) {
      var id = idLocal(nombre), sal = String(Math.random()).slice(2);
      if (todas()[id]) return Promise.reject(new Error("Ese usuario ya existe. Toca Ya tengo una cuenta."));
      return resumen(clave, sal).then(function (h) {
        var c = todas(); c[id] = { nombre: nombre.trim(), sal: sal, hash: h, datos: datos || {} };
        if (!escribir(LLAVE, c)) throw new Error("Este navegador no permite guardar. Puedes seguir sin cuenta.");
        recordar(id); return publico(id, c[id]);
      });
    },
    entrar: function (nombre, clave) {
      var id = idLocal(nombre), u = todas()[id], mal = "Usuario o contraseña incorrectos.";
      if (!u) return Promise.reject(new Error(mal));
      return resumen(clave, u.sal).then(function (h) {
        if (u.hash !== h) throw new Error(mal);
        recordar(id); return publico(id, u);
      });
    },
    guardar: function (id, datos) {
      var c = todas(); if (!c[id]) return Promise.resolve(false);
      c[id].datos = datos; return Promise.resolve(escribir(LLAVE, c));
    },
    traer: function () { return Promise.resolve(null); },
    salir: function () { recordar(null); return Promise.resolve(); },
    borrar: function (id) { var c = todas(); delete c[id]; recordar(null); escribir(LLAVE, c); return Promise.resolve(); }
  };

  /* ───── Modo en línea: Firebase Authentication y Cloud Firestore, por sus direcciones web ───── */
  function enLinea(cx) {
    var AUTH = "https://identitytoolkit.googleapis.com/v1/accounts:", FICHA = "https://securetoken.googleapis.com/v1/token",
      BASE = "https://firestore.googleapis.com/v1/projects/" + cx.projectId + "/databases/(default)/documents/usuarios/",
      COPIA = "guia-nube-v1", ficha = null, vence = 0, espera = 0, enCola = null, avisos = [];
    /* copia: respaldo en el equipo, por si se va internet. Nunca incluye la contraseña. */
    var copia = leer(COPIA);

    function fallo(codigo) {
      var m = {
        EMAIL_EXISTS: "Ese usuario ya existe. Elige otro o toca Ya tengo una cuenta.",
        INVALID_LOGIN_CREDENTIALS: "Usuario o contraseña incorrectos.", EMAIL_NOT_FOUND: "Usuario o contraseña incorrectos.", INVALID_PASSWORD: "Usuario o contraseña incorrectos.",
        WEAK_PASSWORD: "La contraseña necesita 6 letras o números, o más.",
        TOO_MANY_ATTEMPTS_TRY_LATER: "Demasiados intentos. Espera unos minutos.",
        INVALID_EMAIL: "Usa solo letras, números, puntos o guiones en el usuario.",
        CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "Por seguridad, sal, vuelve a ingresar y borra la cuenta.",
        RED: "No hay conexión con la base de datos. Revisa tu internet e intenta de nuevo."
      };
      var e = new Error(m[codigo] || "La base de datos no respondió bien (" + codigo + ")."); e.codigo = codigo; return e;
    }
    function pedir(url, op) {
      return fetch(url, op).then(function (r) {
        return r.text().then(function (t) {
          var j = {}; try { j = JSON.parse(t); } catch (e) {}
          if (r.ok) return j;
          var x = j.error || {}, e = fallo(String(x.message || x.status || r.status).split(" ")[0]); e.estado = r.status; throw e;
        });
      }, function () { throw fallo("RED"); });
    }
    function json(url, cuerpo) { return pedir(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) }); }
    /* Firebase pide un correo: se arma uno interno con el usuario. No se envía ni se recibe nada en él. */
    function correo(nombre) {
      var u = nombre.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".");
      if (!/^[a-z0-9](?:[a-z0-9._-]*[a-z0-9])?$/.test(u) || /\.\./.test(u)) throw fallo("INVALID_EMAIL");
      return u + "@" + cx.projectId + ".firebaseapp.com";
    }
    function autoriza(r) { ficha = r.idToken; vence = Date.now() + (r.expiresIn - 120) * 1000; return r; }
    function permiso() {
      if (ficha && Date.now() < vence) return Promise.resolve(ficha);
      if (!copia) return Promise.reject(fallo("RED"));
      return pedir(FICHA + "?key=" + cx.apiKey, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(copia.refresco) })
        .then(function (r) { copia.refresco = r.refresh_token; escribir(COPIA, copia); autoriza({ idToken: r.id_token, expiresIn: +r.expires_in }); return ficha; });
    }
    function documento(metodo, id, cuerpo, urgente) {
      return permiso().then(function (f) {
        return pedir(BASE + id, { method: metodo, keepalive: !!urgente && (cuerpo || "").length < 60000, headers: { Authorization: "Bearer " + f, "Content-Type": "application/json" }, body: cuerpo });
      });
    }
    function bajar(id) {
      return documento("GET", id).then(function (d) {
        var c = d.fields || {}, x = {}; try { x = JSON.parse(c.datos.stringValue); } catch (e) {}
        return { nombre: c.nombre ? c.nombre.stringValue : "", datos: x };
      }, function (e) { if (e.estado === 404) return null; throw e; });
    }
    function subir(id, nombre, datos, urgente) {
      return documento("PATCH", id, JSON.stringify({ fields: { nombre: { stringValue: nombre }, datos: { stringValue: JSON.stringify(datos) }, actualizado: { timestampValue: new Date().toISOString() } } }), urgente);
    }
    function abrir(r, nombre, datos) {
      autoriza(r); copia = { id: r.localId, nombre: nombre, refresco: r.refreshToken, datos: datos, pendiente: false }; escribir(COPIA, copia);
      return { id: r.localId, nombre: nombre, datos: datos };
    }
    /* Junta los cambios seguidos en un solo envío. */
    function enviar(urgente) {
      clearTimeout(espera); espera = 0;
      if (!enCola || !copia) return Promise.resolve(true);
      var datos = enCola, lista = avisos, id = copia.id; enCola = null; avisos = [];
      return subir(id, copia.nombre, datos, urgente).then(function () { return true; }, function () { return false; }).then(function (ok) {
        if (copia && copia.id === id && !enCola) { copia.pendiente = !ok; escribir(COPIA, copia); if (!ok) enCola = datos; }
        lista.forEach(function (f) { f(ok); }); return ok;
      });
    }
    window.addEventListener("pagehide", function () { enviar(true); });
    window.addEventListener("online", function () { enviar(); });

    return {
      nube: true, minimo: 6,
      sesion: function () {
        if (!copia) return Promise.resolve(null);
        var aqui = { id: copia.id, nombre: copia.nombre, datos: copia.datos };
        return bajar(copia.id).then(function (d) {
          if (!d) return aqui;
          return { id: copia.id, nombre: d.nombre || copia.nombre, datos: d.datos, pendiente: copia.pendiente ? copia.datos : null };
        }, function (e) {
          /* Cuenta borrada o permiso retirado: se cierra. Sin internet: se sigue con la copia. */
          if (/TOKEN_EXPIRED|USER_NOT_FOUND|USER_DISABLED|INVALID_REFRESH_TOKEN/.test(e.codigo)) { copia = null; escribir(COPIA, null); return null; }
          return aqui;
        });
      },
      crear: function (nombre, clave, datos) {
        nombre = nombre.trim(); var mail; try { mail = correo(nombre); } catch (e) { return Promise.reject(e); }
        return json(AUTH + "signUp?key=" + cx.apiKey, { email: mail, password: clave, returnSecureToken: true }).then(function (r) {
          var u = abrir(r, nombre, datos || {});
          return subir(u.id, nombre, u.datos).then(function () { return u; }, function (e) {
            /* Sin base de datos no se deja una cuenta a medias. */
            var f = ficha; copia = null; ficha = null; escribir(COPIA, null);
            return json(AUTH + "delete?key=" + cx.apiKey, { idToken: f }).catch(function () {}).then(function () { throw e; });
          });
        });
      },
      entrar: function (nombre, clave) {
        var mail; try { mail = correo(nombre); } catch (e) { return Promise.reject(e); }
        return json(AUTH + "signInWithPassword?key=" + cx.apiKey, { email: mail, password: clave, returnSecureToken: true }).then(function (r) {
          abrir(r, nombre.trim(), {});
          return bajar(r.localId).then(function (d) { return abrir(r, d && d.nombre || nombre.trim(), d ? d.datos : {}); }, function (e) { copia = null; ficha = null; escribir(COPIA, null); throw e; });
        });
      },
      guardar: function (id, datos) {
        if (!copia || copia.id !== id) return Promise.resolve(false);
        datos = JSON.parse(JSON.stringify(datos)); copia.datos = datos; copia.pendiente = true; escribir(COPIA, copia); enCola = datos;
        clearTimeout(espera); espera = setTimeout(enviar, 900);
        return new Promise(function (ok) { avisos.push(ok); });
      },
      traer: function (id) { return enCola ? Promise.resolve(null) : bajar(id).then(function (d) { return d && d.datos; }, function () { return null; }); },
      salir: function () { return enviar().then(function () { copia = null; ficha = null; enCola = null; escribir(COPIA, null); }); },
      borrar: function (id) {
        clearTimeout(espera); enCola = null;
        return documento("DELETE", id).then(permiso).then(function (f) { return json(AUTH + "delete?key=" + cx.apiKey, { idToken: f }); })
          .then(function () { copia = null; ficha = null; escribir(COPIA, null); });
      }
    };
  }

  var cx = window.CONEXION || {};
  /* Dentro de Claude no se permite salir a otros servidores: allí la guía funciona en modo local. */
  window.CUENTAS = cx.apiKey && cx.projectId && !window.claude && !/claude/.test(location.hostname) ? enLinea(cx) : local;
})();
