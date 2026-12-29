(function(){
"use strict";
var G = window.GUIA, P = G.piezas;
var PASOS = [
  {id:"mapa",        nombre:"Mapa",               guia:"Elige una pieza para explorar"},
  {id:"composicion", nombre:"Composición sonora", guia:"Lectura por capas, con paisaje sonoro"},
  {id:"cortinilla",  nombre:"Cortinilla",         guia:"Del resultado al proceso, en un mismo encuadre"},
  {id:"lectura",     nombre:"Tu lectura",         guia:"Dale tu significado y llévate la tarjeta"}
];
/* Los pasos 2 y 3 toman la paleta del mural (campo "paleta" de datos.js). */
function colores(p){var c=p.paleta||["#f2c230","#35a7ee","#f0584a"];return "--amarillo:"+c[0]+";--azul:"+c[1]+";--rojo:"+c[2]+";--lado:"+esc(p.color)+";--techo:"+esc(p.acento)}
var COLORES = ["var(--amarillo)","var(--azul)","var(--rojo)","var(--azul)","var(--rojo)","var(--amarillo)"];
var ETAPAS = ["Boceto","Bloques de color","Volumen y luz","Detalle y firma"];
/* Solo para abrir enlaces compartidos con la versión anterior del paso 4. */
var PALABRAS = ["Memoria","Protesta","Identidad","Humor","Territorio","Homenaje","Denuncia","Arte"];
/* Estado del recorrido. Con usuario se guarda en cada acción; sin usuario vive en memoria. */
var CUENTAS=window.CUENTAS;
var est = {gracias:false, presenta:false, falla:false, dedicadas:[], quitadas:[], usuario:null, nombre:"", paso:-1, pieza:0, capa:0, turno:0, firma:"", lecturas:{}, capas:{}, procesos:{}, sonidos:{}, visitadas:{}, palabras:[], zoom:1, ang:Math.PI/4*(window.innerWidth<=760?3:1), aviso:true, x:50};
var vista = document.getElementById("vista");

function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function rico(s){return esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")}
function o(v,alt){return v ? esc(v) : (alt||"por confirmar")}
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
/* ───── Usuario y guardado (ver js/cuentas.js) ───── */
var GUARDA=["lecturas","dedicadas","visitadas","capas","procesos","sonidos","palabras","firma","quitadas"];
function vacioEstado(){return {lecturas:{},dedicadas:[],visitadas:{},capas:{},procesos:{},sonidos:{},palabras:[],firma:"",quitadas:[]}}
function progreso(){
  var d={pieza:est.pieza,paso:Math.max(0,Math.min(3,est.paso)),fecha:new Date().toISOString()};
  GUARDA.forEach(function(k){d[k]=est[k]}); return d;
}
/* Se llama en cada paso, respuesta, capa leída y tarjeta. */
function guardar(){if(est.usuario) CUENTAS.guardar(est.usuario,progreso()).then(function(ok){est.falla=!ok;pintarSesion()})}
function limpiar(){est.usuario=null;est.nombre="";est.pieza=0;est.capa=0;est.turno=0;var v=vacioEstado();GUARDA.forEach(function(k){est[k]=v[k]})}
/* Entra un usuario. Lo que se hizo sin cuenta se suma a lo suyo, sin reemplazarlo. */
function recibir(u,sumar){
  var antes={}, d=u.datos||{}, v=vacioEstado(); GUARDA.forEach(function(k){antes[k]=est[k];est[k]=d[k]||v[k]});
  if(!d.lecturas) for(var k in d.tipos||{}) est.lecturas[k]={t:[d.tipos[k]]};
  if(sumar){
    ["visitadas","capas","procesos","sonidos"].forEach(function(k){for(var n in antes[k])est[k][n]=antes[k][n]});
    for(var n in antes.lecturas) if(tiene(antes.lecturas[n])&&!tiene(est.lecturas[n])) est.lecturas[n]=antes.lecturas[n];
    est.dedicadas=est.dedicadas.concat(antes.dedicadas); est.firma=est.firma||antes.firma;
  } else est.pieza=P[d.pieza]?d.pieza:0;
  est.usuario=u.id; est.nombre=u.nombre; est.pasoGuardado=d.paso||0;
}
/* La misma cuenta en dos equipos: se juntan las lecturas y gana la más reciente de cada grafiti. */
function fusionar(d){
  var antes=JSON.stringify([est.lecturas,est.dedicadas,est.visitadas]);
  for(var n in d.lecturas||{}){var a=est.lecturas[n],b=d.lecturas[n];if(tiene(b)&&(!tiene(a)||(b.d||"")>(a.d||"")))est.lecturas[n]=b}
  ["visitadas","capas","procesos","sonidos"].forEach(function(k){for(var n in d[k]||{})est[k][n]=d[k][n]});
  est.quitadas=est.quitadas.concat((d.quitadas||[]).filter(function(q){return est.quitadas.indexOf(q)<0}));
  var tengo=est.dedicadas.map(function(q){return q.id});
  est.dedicadas=est.dedicadas.concat((d.dedicadas||[]).filter(function(q){return tengo.indexOf(q.id)<0})).filter(function(q){return est.quitadas.indexOf(q.id)<0});
  return antes!==JSON.stringify([est.lecturas,est.dedicadas,est.visitadas]);
}
/* Al volver a la pestaña se traen los cambios hechos en otro equipo. */
document.addEventListener("visibilitychange",function(){
  if(document.hidden||!est.usuario||!CUENTAS.nube) return;
  var id=est.usuario;
  CUENTAS.traer(id).then(function(d){
    if(!d||est.usuario!==id||!fusionar(d)) return;
    pintarSesion();
    if($("dialog[open]")||/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) return;
    if(est.paso===5) biblioteca(); else if(est.paso===3) pintarTurno();
  });
});
/* Menú de arriba: biblioteca y cuenta */
function pintarSesion(){
  var n=leidas(est.lecturas).length+est.dedicadas.length, abierto=$("#sesion details[open]");
  $("#sesion").innerHTML='<button class="ir-bib" data-ir="5"'+(est.paso===5?' aria-current="page"':"")+' aria-label="Mi biblioteca, '+n+(n===1?" tarjeta":" tarjetas")+'"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="3" width="12" height="15" rx="1.5"/><path d="M16 21H5.5A1.5 1.5 0 0 1 4 19.5V7"/></svg><span>Mi biblioteca</span>'+(n?'<b>'+n+'</b>':"")+'</button>'+
    (est.usuario?'<details class="menu"'+(abierto?" open":"")+'><summary aria-label="Cuenta de '+esc(est.nombre)+'"><i>'+esc(est.nombre.charAt(0).toUpperCase())+'</i><span>'+esc(est.nombre)+'</span></summary><div><p>'+(est.falla?(CUENTAS.nube?"Sin conexión. Se guardará al volver internet.":"No se pudo guardar en este navegador."):CUENTAS.nube?"Tu recorrido se guarda solo. Ábrelo en cualquier equipo.":"Tu recorrido se guarda solo.")+'</p><button data-ir="5">Mi biblioteca</button><button data-ir="-1">Mi cuenta</button><button data-salir>Salir</button></div></details>'
      :'<button class="entrar" data-cuenta="entrar">Ingresar</button>');
  var b=$("[data-salir]");
  if(b) b.onclick=function(){guardar();CUENTAS.salir();limpiar();ir(-1)};
}
/* Ventana para ingresar o crear usuario. Al terminar, la persona sigue donde estaba. */
function pedirCuenta(modo){
  var crear=modo==="crear", n=leidas(est.lecturas).length, d=ventana("cuenta-v",
    '<form novalidate><button type="button" class="cerrar-x" data-no aria-label="Cerrar">✕</button><h2 id="vt">'+(crear?"Crea tu usuario":"Ingresa a tu biblioteca")+'</h2>'+
    '<p>'+(crear?(n?"Tienes "+n+(n===1?" tarjeta":" tarjetas")+" sin guardar. Al crear tu usuario "+(n===1?"queda":"quedan")+" en tu biblioteca.":"Tu recorrido y tus tarjetas se guardan solos en tu biblioteca."):"Escribe tu usuario y tu contraseña.")+'</p>'+
    '<label for="u">Usuario<input id="u" autocomplete="username" autocapitalize="none" maxlength="30"></label>'+
    '<label for="c">Contraseña<input id="c" type="password" autocomplete="'+(crear?"new-password":"current-password")+'" maxlength="60"></label>'+
    '<p class="error" id="err" role="alert"></p>'+
    '<button class="btn prim" type="submit">'+(crear?"Crear mi usuario":"Ingresar")+'</button>'+
    '<button class="enlace" type="button" data-otro>'+(crear?"Ya tengo una cuenta":"No tengo cuenta, crear mi usuario")+'</button>'+
    '<p class="mini">'+(!CUENTAS.nube?"Funciona solo en este navegador. No uses una contraseña que ya uses en otro sitio.":crear?"Anota tu contraseña: no se puede recuperar. Al crear tu usuario autorizas guardar tus respuestas para este trabajo de grado. Puedes borrarlas en Mi cuenta.":"Usa el mismo usuario y contraseña en el computador y en el celular.")+'</p></form>');
  $("[data-otro]",d).onclick=function(){d.close();pedirCuenta(crear?"entrar":"crear")};
  $("form",d).onsubmit=function(e){
    e.preventDefault();
    var nombre=$("#u",d).value.trim(), clave=$("#c",d).value, err=$("#err",d);
    if(nombre.length<3||clave.length<CUENTAS.minimo){err.textContent="Usuario de 3 letras o más y contraseña de "+CUENTAS.minimo+" o más.";return}
    var env=$("[type=submit]",d); if(env.disabled) return; env.disabled=true; err.textContent="";
    (crear?CUENTAS.crear(nombre,clave,progreso()):CUENTAS.entrar(nombre,clave)).then(function(u){
      recibir(u,true); guardar(); d.close();
      if(est.paso<0&&crear) ir(0); else mostrar(est.paso,true);
    },function(x){env.disabled=false;err.textContent=x.message});
  };
}
function ventana(clase,html){
  var d=document.createElement("dialog"); d.className="ventana "+clase; d.setAttribute("aria-labelledby","vt"); d.innerHTML=html;
  document.body.appendChild(d);
  d.addEventListener("close",function(){d.remove()});
  d.addEventListener("click",function(e){if(e.target===d)d.close()});
  $$("[data-no]",d).forEach(function(b){b.onclick=function(){d.close()}});
  d.showModal(); return d;
}
/* Cierre: aparece la primera vez que alguien guarda o dedica una tarjeta. */
var CREDITO="Esta guía es el trabajo de grado de Iván Bermejo, del programa de Diseño Gráfico de la Fundación Universitaria Los Libertadores, 2026.";
function gracias(){
  if(est.gracias) return; est.gracias=true;
  setTimeout(function(){
    var sig=siguiente(), d=ventana("gracias",'<div class="tira" aria-hidden="true">'+P.filter(function(p){return p.muro}).map(function(p){return '<img src="'+esc(p.muro)+'" alt="">'}).join("")+'</div>'+
      '<div><h2 id="vt">Gracias por hacer parte de esta lectura</h2><p>Tu mirada también guarda la memoria de estos grafitis.</p><p class="credito">'+CREDITO+'</p>'+
      '<div class="acciones">'+(sig>-1?'<button class="btn prim" data-sig>Recorrer otro grafiti</button>':'<button class="btn prim" data-bibl>Ver mi biblioteca</button>')+'<button class="btn" data-no>Cerrar</button></div></div>');
    var b=$("[data-sig]",d), c=$("[data-bibl]",d);
    if(b) b.onclick=function(){d.close();llevarAlMapa(sig)};
    if(c) c.onclick=function(){d.close();ir(5)};
  },700);
}
function inicio(){
  var n=leidas(est.lecturas).length;
  vista.innerHTML='<div class="inicio"><section><h2>Graffiti y patrimonio en el centro histórico de Bogotá<br><em>Un lenguaje que dialoga</em></h2>'+
    '<p>Recorre la ciudad en cuatro pasos: ubica la pieza, léela por capas, mira su proceso y deja tu lectura. Cada grafiti te deja una tarjeta para tu biblioteca.</p></section>'+
    (est.usuario?'<div class="tarjeta cuenta"><p>Hola, <strong>'+esc(est.nombre)+'</strong>.</p>'+
      '<p>Grafitis recorridos: '+cuenta(est.visitadas)+' de '+P.length+'<br>Tarjetas en tu biblioteca: '+(n+est.dedicadas.length)+'</p>'+
      '<button class="btn prim" data-ir="'+(est.pasoGuardado||0)+'">Continuar mi recorrido</button>'+
      '<button class="btn" data-ir="5">Mi biblioteca</button><button class="btn" id="borrar">Borrar mi cuenta</button></div>'
    :'<div class="tarjeta cuenta"><button class="btn prim" data-ir="0">Empezar el recorrido</button>'+
      '<p>Con un usuario, tus tarjetas quedan guardadas en tu biblioteca.</p>'+
      '<button class="btn" data-cuenta="crear">Crear mi usuario</button><button class="btn" data-cuenta="entrar">Ya tengo una cuenta</button></div>')+'</div>';
  if(!est.usuario) return;
  var listo=false;
  $("#borrar").onclick=function(){
    if(!listo){listo=true;this.textContent="Toca otra vez para borrar";return}
    CUENTAS.borrar(est.usuario).then(function(){limpiar();mostrar(-1,true)},function(x){$("#borrar").textContent=x.message});
  };
}

function quieto(){return window.matchMedia("(prefers-reduced-motion:reduce)").matches}
function vacio(txt){return '<div class="vacio">'+(txt||"Imagen por documentar")+'</div>'}
function selector(){
  return '<div class="selector" role="group" aria-label="Elegir pieza">'+P.map(function(p,i){
    return '<button data-pieza="'+i+'" aria-pressed="'+(i===est.pieza)+'" aria-label="Pieza '+(i+1)+'">'+(i+1)+'</button>';
  }).join("")+'</div>';
}

/* ───── Paso 1 ───── */
function paso1(){
  var toque=window.matchMedia("(hover:none)").matches;
  vista.innerHTML =
   '<div class="p1"><div class="col-mapa"><section class="mapa" aria-label="Mapa esquemático con '+P.length+' puntos">'+
   '<svg id="plano" aria-hidden="true"></svg><div id="pines">'+P.map(function(p,i){
     return '<button class="pin" data-pieza="'+i+'" aria-pressed="'+(i===est.pieza)+'" aria-label="Punto '+(i+1)+': '+esc(p.titulo)+'"><b>'+(i+1)+'</b><span aria-hidden="true">'+esc(p.titulo)+'</span></button>';
   }).join("")+'</div>'+
   '<div class="controles"><button data-zoom="1.25" aria-label="Acercar">+</button><button data-zoom="0.8" aria-label="Alejar">−</button><button data-giro aria-label="Girar el mapa">⟳</button><button id="ayuda" aria-label="Cómo usar el mapa">?</button></div>'+
   '<div class="norte" id="norte" role="img" aria-label="Norte del esquema"><span><em>▲</em>N</span></div>'+
   '<div class="leyenda"><span>Vista esquemática: no corresponde a calles reales</span><span>Línea punteada: recorrido sugerido</span></div>'+
   '<div class="velo" id="velo" role="dialog" aria-labelledby="velo-t"><div class="aviso-mapa"><button class="cerrar-x" data-cierra aria-label="Cerrar aviso">✕</button>'+
     '<h2 id="velo-t">Explora la ciudad</h2><p>'+(toque?'Cada número es un grafiti. Toca su edificio: crece, se pinta y su ficha aparece debajo del mapa.':'Cada número es un grafiti. Pasa el cursor por su edificio y se pinta. Haz clic y su ficha se abre al lado.')+'</p>'+
     '<p>Arrastra el mapa para girarlo.</p><button class="btn prim" data-cierra>Abrir el mapa</button></div></div>'+
   '</section></div>'+
   '<aside class="ficha" id="ficha" aria-live="polite"></aside></div>';
  pintarFicha(); crearMapa();
  var velo=$("#velo");
  function aviso(abierto,mover){
    est.aviso=abierto; velo.classList.toggle("fuera",!abierto);
    velo.inert=!abierto; ["#pines",".controles"].forEach(function(s){$(s).inert=abierto});
    if(!abierto) mapa.ola(); else mapa.mover();
    if(mover) (abierto?$(".btn",velo):$('.pin[data-pieza="'+est.pieza+'"]')).focus({preventScroll:true});
  }
  $$("[data-cierra]",velo).forEach(function(b){b.onclick=function(){aviso(false,true)}});
  velo.onclick=function(e){if(e.target===velo) aviso(false,true)};
  velo.onkeydown=function(e){if(e.key==="Escape") aviso(false,true)};
  $("#ayuda").onclick=function(){aviso(true,true)};
  aviso(est.aviso,false);
  if(est.presenta){est.presenta=false;mapa.presentar(est.pieza)}
}

/* Ciudad en 3D isométrico. Cada pieza es un edificio: gris en reposo; al señalarlo crece y se pinta con su mural.
   Los muros ya recorridos se quedan pintados. */
/* Alturas de las casas: siempre las mismas para que la ciudad se reconozca. */
function ALTOS(c,f){return [8,18,34,12,26,15,42][((c+14)*5+(f+14)*3+(c*f&3))%7]}
var mapa=null;
function crearMapa(){
  var svg=$("#plano"), NS="http://www.w3.org/2000/svg", S=85, encima=-1, suelta=0, corriendo=false, antes=0, listo=0;
  var quieto=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  var ang=est.ang, zoom=est.zoom, foco=null, pines=$$("#pines .pin");
  function el(t,padre,at){var e=document.createElementNS(NS,t);for(var k in at)e.setAttribute(k,at[k]);padre.appendChild(e);return e}
  function rgb(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
  function mezcla(a,b,t){return "rgb("+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join()+")"}
  function sombra(c,k){return c.map(function(v){return Math.min(255,v*k)})}
  var sin,cos;
  function pr(c,f,z){var x=c-4.5,y=f-3.5;return [(x*cos-y*sin)*S,(x*sin+y*cos)*S*.52-(z||0)]}
  function pts(a){return a.map(function(q){return q[0].toFixed(1)+","+q[1].toFixed(1)}).join(" ")}

  var gCharcos=el("g",svg), ruta=el("polyline",svg,{fill:"none",stroke:"#f2c230","stroke-width":3,"stroke-dasharray":"8 9","stroke-linejoin":"round"}), gBloques=el("g",svg);
  svg.appendChild(ruta); ruta.style.pointerEvents="none"; ruta.style.opacity=.75;
  /* El recorrido sigue las calles y se dibuja encima para que siempre se vea. */
  var camino=[];
  P.forEach(function(p,i){
    var a=p.mapa, b=P[i+1]&&P[i+1].mapa;
    camino.push([a[0],a[1]+.5]);
    if(b&&b[1]!==a[1]){var x=b[0]+(b[0]<a[0]?.5:-.5);camino.push([x,a[1]+.5],[x,b[1]+.5])}
  });
  var B=[], ESQ=[[-1,-1],[1,-1],[1,1],[-1,1]], NOR=[[0,-1],[1,0],[0,1],[-1,0]], GRIS=[62,65,76];
  for(var c=-7;c<17;c++)for(var f=-8;f<16;f++){
    if(Math.hypot(c-4.5,f-3.5)>10.5) continue;
    var n=-1; P.forEach(function(p,i){if(p.mapa[0]===c&&p.mapa[1]===f)n=i});
    var d={c:c,f:f,n:n,m:n<0?.33:.46,base:n<0?ALTOS(c,f):46,h:4,v:0,t:0,espera:0};
    d.g=el("g",gBloques,n<0?{}:{"class":"pieza","data-i":n});
    d.caras=NOR.map(function(x,i){
      var o={pol:el("polygon",d.g,{stroke:"#4a4d58","stroke-width":1,"stroke-linejoin":"round"})};
      if(n>-1&&i%2===0&&P[n].muro) o.img=el("image",d.g,{href:P[n].muro,width:100,preserveAspectRatio:"xMidYMin slice"});
      return o;
    });
    d.techo=el("polygon",d.g,{stroke:"#4a4d58","stroke-width":1,"stroke-linejoin":"round"});
    if(n>-1){d.techo.setAttribute("stroke","#f2c230");d.techo.setAttribute("stroke-width",2);d.color=rgb(P[n].color);d.acento=rgb(P[n].acento);d.charco=el("ellipse",gCharcos,{fill:P[n].color})}
    B.push(d);
  }
  function metas(d){
    if(est.aviso||performance.now()<d.espera) return [d.n<0?6:14,0];
    if(d.n<0){
      var h=d.base, v=encima>-1?encima:est.pieza, p=P[v].mapa;
      /* Las casas vecinas se agachan para dejar ver el muro. */
      if(Math.max(Math.abs(d.c-p[0]),Math.abs(d.f-p[1]))<2) h=Math.min(h,10);
      return [h,0];
    }
    if(d.n===encima) return [156,1];
    if(d.n===est.pieza) return [122,1];
    return est.visitadas[d.n]?[88,1]:[52,P[d.n].muro?.3:0];
  }
  function dibujar(d){
    var m=d.m, abajo=ESQ.map(function(e){return pr(d.c+e[0]*m,d.f+e[1]*m)}), arriba=abajo.map(function(q){return [q[0],q[1]-d.h]});
    d.caras.forEach(function(o,i){
      var j=(i+1)%4, nx=NOR[i][0]*cos-NOR[i][1]*sin, ny=NOR[i][0]*sin+NOR[i][1]*cos, ve=ny>.001;
      o.pol.style.display=ve?"":"none"; if(o.img) o.img.style.display=ve&&d.t>.01?"":"none";
      if(!ve) return;
      var luz=.74-.22*nx, base=sombra(GRIS,luz);
      o.pol.setAttribute("points",pts([abajo[i],abajo[j],arriba[j],arriba[i]]));
      o.pol.setAttribute("fill",d.n<0?mezcla(base,base,0):mezcla(base,sombra(d.color,luz+.25),d.t));
      if(o.img&&d.t>.01){
        var a=arriba[i],b=arriba[j]; if(a[0]>b[0]){a=arriba[j];b=arriba[i]}
        var e=2*m*S/100;
        o.img.setAttribute("height",(d.h/e).toFixed(2));
        o.img.setAttribute("transform","matrix("+[(b[0]-a[0])/100,(b[1]-a[1])/100,0,e,a[0],a[1]].map(function(v){return v.toFixed(4)}).join()+")");
        o.img.setAttribute("opacity",d.t.toFixed(2));
      }
    });
    d.techo.setAttribute("points",pts(arriba));
    d.techo.setAttribute("fill",d.n<0?"#343741":mezcla([74,63,28],d.acento,d.t));
    if(d.charco){
      var q=pr(d.c,d.f+.1);
      d.charco.setAttribute("cx",q[0]);d.charco.setAttribute("cy",q[1]);
      d.charco.setAttribute("rx",d.t*S*1.05);d.charco.setAttribute("ry",d.t*S*.56);
    }
  }
  function cuadro(ahora){
    if(!svg.isConnected){corriendo=false;return}
    var dt=Math.min(.034,(ahora-antes)/1000||.016), vivo=false, giro=ang!==est.ang||!listo; antes=ahora;
    if(quieto){ang=est.ang;zoom=est.zoom}
    if(Math.abs(est.ang-ang)>.002){ang+=(est.ang-ang)*Math.min(1,dt*9);vivo=true}else ang=est.ang;
    if(Math.abs(est.zoom-zoom)>.003){zoom+=(est.zoom-zoom)*Math.min(1,dt*9);vivo=true}else zoom=est.zoom;
    sin=Math.sin(ang);cos=Math.cos(ang);
    if(giro){
      B.forEach(function(d){d.y=pr(d.c,d.f)[1]});
      B.slice().sort(function(a,b){return a.y-b.y}).forEach(function(d){gBloques.appendChild(d.g)});
      ruta.setAttribute("points",pts(camino.map(function(q){return pr(q[0],q[1])})));
      $("#norte").style.transform="rotate("+(ang*180/Math.PI-45)+"deg)";
    }
    B.forEach(function(d){
      var m=metas(d), dh=m[0]-d.h, dp=m[1]-d.t, cambia=giro;
      if(ahora<d.espera) vivo=true;
      if(quieto){if(dh||dp)cambia=true;d.h=m[0];d.t=m[1]}
      else {
        if(Math.abs(dh)>.2||Math.abs(d.v)>.5){d.v+=(dh*150-d.v*15)*dt;d.h=Math.max(1,d.h+d.v*dt);cambia=vivo=true}
        if(Math.abs(dp)>.01){d.t+=dp*Math.min(1,dt*7);cambia=vivo=true}else if(dp){d.t=m[1];cambia=true}
      }
      if(cambia) dibujar(d);
    });
    /* Encuadre: caben todas las piezas; al acercar, el centro se va hacia la elegida. */
    var W=svg.clientWidth||1,H=svg.clientHeight||1,xs=[],ys=[];
    P.forEach(function(p){var q=pr(p.mapa[0],p.mapa[1]);xs.push(q[0]);ys.push(q[1])});
    var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys)-250,y1=Math.max.apply(0,ys)+(W<500?150:75);
    var k=Math.min(W/(x1-x0+(W<500?130:180)),H/(y1-y0),1.7)*zoom, s=pr(P[est.pieza].mapa[0],P[est.pieza].mapa[1],60);
    if(!foco||quieto) foco=s; else {var fx=s[0]-foco[0],fy=s[1]-foco[1];if(Math.abs(fx)+Math.abs(fy)>.5){foco=[foco[0]+fx*Math.min(1,dt*6),foco[1]+fy*Math.min(1,dt*6)];vivo=true}}
    var w=Math.max(0,Math.min(1,(zoom-1)*1.4)), cx=(x0+x1)/2*(1-w)+foco[0]*w, cy=(y0+y1)/2*(1-w)+foco[1]*w;
    svg.setAttribute("viewBox",[cx-W/k/2,cy-H/k/2,W/k,H/k].join(" "));
    B.forEach(function(d){
      if(d.n<0) return;
      var q=pr(d.c,d.f,d.h+26), x=(q[0]-cx)*k+W/2, y=(q[1]-cy)*k+H/2, pin=pines[d.n], r=pin.lastChild, mitad=r.offsetWidth/2+8;
      pin.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px)";
      pin.style.visibility=x<-10||x>W+10||y<0||y>H?"hidden":"";
      r.style.setProperty("--corre",(Math.max(mitad-x,0)+Math.min(W-mitad-x,0)).toFixed(0)+"px");
      pin.classList.toggle("viva",d.n===encima&&!est.aviso);
    });
    listo=1;
    if(vivo) requestAnimationFrame(cuadro); else corriendo=false;
  }
  function mover(){if(!corriendo){corriendo=true;antes=performance.now();requestAnimationFrame(cuadro)}}
  function senalar(i){clearTimeout(suelta);if(encima!==i){encima=i;mover()}}
  function soltar(){clearTimeout(suelta);suelta=setTimeout(function(){encima=-1;mover()},140)}
  pines.forEach(function(b,i){
    b.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")senalar(i)});
    b.addEventListener("pointerleave",soltar);
    b.addEventListener("focus",function(){if(b.matches(":focus-visible"))senalar(i)});
    b.addEventListener("blur",soltar);
  });
  /* Señalar, elegir y arrastrar para girar */
  var ini=null, arrastro=false;
  function pieza(e){var g=e.target.closest&&e.target.closest(".pieza");return g?+g.dataset.i:-1}
  svg.addEventListener("pointerdown",function(e){ini={x:e.clientX,a:est.ang};arrastro=false});
  svg.addEventListener("pointermove",function(e){
    if(ini){
      var dx=e.clientX-ini.x;
      if(!arrastro&&Math.abs(dx)>6){arrastro=true;svg.setPointerCapture(e.pointerId);svg.classList.add("girando");encima=-1}
      if(arrastro){est.ang=ini.a-dx*.007;mover()}
      return;
    }
    if(e.pointerType!=="mouse") return;
    var i=pieza(e); if(i>-1) senalar(i); else if(encima>-1) soltar();
  });
  function fin(){ini=null;svg.classList.remove("girando")}
  svg.addEventListener("pointerup",fin); svg.addEventListener("pointercancel",fin);
  svg.addEventListener("pointerleave",function(){if(!arrastro)ini=null;soltar()});
  svg.addEventListener("click",function(e){if(arrastro){arrastro=false;return}var i=pieza(e);if(i>-1)elegirPieza(i)});
  /* Al llegar desde el paso 4, el edificio elegido crece solo unos segundos. */
  mapa={mover:mover,presentar:function(i){setTimeout(function(){senalar(i);suelta=setTimeout(function(){encima=-1;mover()},3200)},quieto?0:900)},ola:function(){
    var p=P[est.pieza].mapa, t=performance.now();
    if(!quieto) B.forEach(function(d){d.espera=t+Math.hypot(d.c-p[0],d.f-p[1])*70});
    mover();
  }};
  mover();
}
function pintarFicha(){
  var p=P[est.pieza];
  $("#ficha").innerHTML =
    '<span class="chip-amarillo">Pieza '+(est.pieza+1)+' de '+P.length+'</span>'+
    (p.foto?'<img class="foto" src="'+esc(p.foto)+'" alt="'+esc(p.fotoAlt)+'">':vacio())+
    '<h2>'+esc(p.titulo)+'</h2><p>'+o(p.descripcion,"Descripción por documentar.")+'</p>'+
    '<ul class="etiquetas"><li>Categoría: '+o(p.categoria)+'</li><li>Modalidad: '+o(p.modalidad)+'</li><li>Estado: '+o(p.estado)+'</li><li>Ubicación: '+o(p.ubicacion)+'</li><li>Autoría: '+o(p.autoria)+'</li>'+extras(p)+'</ul>'+
    '<button class="btn prim" data-ir="1">Continuar →</button>';
}

/* ───── Paso 2 ───── */
function tarjeta(c,i){
  return '<article class="tarjeta'+(i===est.capa?" activa":"")+'" id="capa'+i+'" style="--c:'+COLORES[i]+'">'+
    '<h3><span class="num">'+(i+1)+'</span>'+esc(c.titulo)+'</h3><p>'+(c.texto?rico(c.texto):"Lectura por documentar (ficha semiótica, Anexo C).")+'</p>'+
    (c.nota?'<p class="mini">'+esc(c.nota)+'</p>':"")+
    (c.detalles?'<div class="detalles">'+c.detalles.map(function(d){return '<img src="'+esc(d.src)+'" alt="'+esc(d.alt)+'">'}).join("")+'</div>':"")+
    '</article>';
}
function sentido(p){
  var s=p.sentido; if(!s) return "";
  return '<section class="sentido"><h2>'+esc(s.titulo)+'</h2><div>'+s.items.map(function(x){return '<article><h3>'+esc(x.titulo)+'</h3><p>'+rico(x.texto)+'</p></article>'}).join("")+'</div>'+
    (s.fuentes?'<p class="mini">Fuentes: '+s.fuentes.map(function(f){return '<a href="'+esc(f.url)+'" target="_blank" rel="noopener">'+esc(f.texto)+'</a>'}).join(", ")+'</p>':"")+'</section>';
}
function extras(p){return (p.extras||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join("")}
function paso2(){
  var p=P[est.pieza], C=p.cubiertas;
  var puntos=p.foto?C.map(function(c,i){
    return '<button class="punto" data-capa="'+i+'" style="left:'+c.punto[0]+'%;top:'+c.punto[1]+'%" aria-pressed="'+(i===est.capa)+'" aria-label="Punto '+(i+1)+': '+esc(c.titulo)+'"><b>'+(i+1)+'</b></button>';
  }).join(""):"";
  vista.innerHTML=
   '<div class="p2'+(p.fotoAncha?" ancha":"")+'" id="p2" style="'+colores(p)+'"><svg id="lineas-arriba" aria-hidden="true"></svg>'+
   '<div class="col">'+C.slice(0,3).map(tarjeta).join("")+'</div>'+
   '<div class="centro"><div class="edificio"><i class="charco"></i><div class="lienzo">'+(p.foto?'<img src="'+esc(p.foto)+'" alt="'+esc(p.fotoAlt)+'">':vacio())+puntos+'</div></div>'+
   '<div class="movil" role="group" aria-label="Elegir capa de lectura"><div class="selector">'+C.map(function(c,i){return '<button data-capa="'+i+'" aria-pressed="'+(i===est.capa)+'" aria-label="'+esc(c.titulo)+'">'+(i+1)+'</button>'}).join("")+'</div></div>'+
   (p.foto?'<p class="mini" style="text-align:center">Toca un número para iluminar esa parte.</p><div class="ver-todo"><button class="btn" id="ver-todo" hidden>Ver obra completa</button></div>':"")+'</div>'+
   '<div class="col">'+C.slice(3).map(function(c,i){return tarjeta(c,i+3)}).join("")+'</div></div>'+
   sentido(p)+
   '<section class="audio" aria-label="Paisaje sonoro">'+
     '<button class="play" id="play" aria-label="Reproducir y armar el grafiti"'+(p.audio||p.foto?"":" disabled")+'>▶</button>'+
     '<div><p><b>Paisaje sonoro</b>: '+o(p.audioDescripcion,"por grabar")+' <span id="tiempo">'+(p.audio?"0:00":(p.foto?"(sonido de prueba)":"(sin archivo todavía)"))+'</span></p>'+
     (p.foto?'<p class="mini">Toca ▶ para escuchar y ver cómo se arma la pieza, capa por capa.'+(p.audio?"":" El sonido es de prueba, generado por la página: no es el paisaje sonoro del lugar.")+'</p>':"")+
     '<input type="range" id="barra" min="0" max="100" value="0" aria-label="Posición del audio"'+(p.audio||p.foto?"":" disabled")+'>'+
     '<p class="subtitulo" id="sub" aria-live="polite"></p>'+
     '<details><summary>Transcripción</summary><p>'+(p.transcripcion?esc(p.transcripcion):"Aún no hay audio grabado, por eso no hay transcripción.")+'</p></details></div></section>'+
   (p.audio?'<audio id="son" src="'+esc(p.audio)+'" preload="metadata"></audio>':"")+
   '<div class="fila"><button class="btn" data-ir="0">← Mapa</button><button class="btn prim derecha" data-ir="2">Continuar →</button></div>';
  restaurar=null;
  if(p.audio||p.foto) conectarAudio(p);
  var todo=$("#ver-todo"); if(todo) todo.onclick=quitarFoco;
  $$(".p2 .tarjeta").forEach(function(t){t.addEventListener("click",function(){elegirCapa(+t.id.slice(4))})});
  /* Señalar una tarjeta levanta su número en la obra, y al revés. */
  $$(".p2 .tarjeta,.lienzo .punto").forEach(function(n){
    var k=n.dataset.capa!==undefined?+n.dataset.capa:+n.id.slice(4);
    function marca(on){$("#capa"+k).classList.toggle("senalada",on);var q=$('.punto[data-capa="'+k+'"]');if(q)q.classList.toggle("senalada",on)}
    n.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")marca(true)}); n.addEventListener("pointerleave",function(){marca(false)});
  });
  var ed=$(".edificio"), sv=$("#lineas-arriba"); sv.style.opacity=0;
  setTimeout(function(){sv.style.transition="opacity .4s";sv.style.opacity=1;lineas()},quieto()?0:1050);
  var img=$(".lienzo img");
  if(img){ img.addEventListener("load",lineas); }
  lineas();
}
function lineas(){
  var svg=$("#lineas-arriba"); if(!svg) return;
  var base=$("#p2").getBoundingClientRect(), s="";
  $$(".lienzo .punto").forEach(function(b){
    var i=+b.dataset.capa, t=$("#capa"+i).getBoundingClientRect(), d=b.getBoundingClientRect();
    var x1=(i<3?t.right:t.left)-base.left, y1=t.top+34-base.top;
    var x2=d.left+d.width/2-base.left, y2=d.top+d.height/2-base.top;
    s+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:'+(i===est.capa?"var(--amarillo)":"#ffffffaa")+'" stroke-width="'+(i===est.capa?2.5:1)+'"/>';
  });
  svg.innerHTML=s;
}
/* Ilumina en color solo la parte que explica la capa; el resto queda en gris oscuro. */
function quitarFoco(){
  var l=$(".lienzo"); if(!l) return;
  l.classList.remove("enfocado");
  $$("#foco,.foco-detalles",l).forEach(function(n){n.remove()});
  var v=$("#ver-todo"); if(v) v.hidden=true;
}
function enfocar(i){
  var p=P[est.pieza], l=$(".lienzo"); if(!p.foto) return;
  quitarFoco();
  var c=p.cubiertas[i], formas=c.zona||[[c.punto[0],c.punto[1],20,13]];
  l.classList.add("enfocado");
  var ref=$(".punto",l);
  if(!formas.length){
    if(c.detalles){
      var d=document.createElement("div");d.className="foco-detalles";
      d.innerHTML=c.detalles.map(function(x){return '<img src="'+esc(x.src)+'" alt="'+esc(x.alt)+'">'}).join("");
      l.insertBefore(d,ref);
    }
  } else {
    var xs=[],ys=[];
    var figuras=formas.map(function(f){
      if(typeof f[0]==="number"){xs.push(f[0]-f[2],f[0]+f[2]);ys.push(f[1]-f[3],f[1]+f[3]);return '<ellipse cx="'+f[0]+'" cy="'+f[1]+'" rx="'+f[2]+'" ry="'+f[3]+'"/>'}
      f.forEach(function(v){xs.push(v[0]);ys.push(v[1])});
      return '<polygon points="'+f.map(function(v){return v.join(",")}).join(" ")+'"/>';
    }).join("");
    var cx=(Math.min.apply(0,xs)+Math.max.apply(0,xs))/2, cy=(Math.min.apply(0,ys)+Math.max.apply(0,ys))/2;
    var caja=document.createElement("div");
    caja.innerHTML='<svg id="foco" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="recorte">'+figuras+'</clipPath></defs>'+
      '<g class="resalte" style="transform-origin:'+cx+'px '+cy+'px"><g fill="none" style="stroke:var(--amarillo)" stroke-width="4" vector-effect="non-scaling-stroke">'+figuras.replace(/\/>/g,' vector-effect="non-scaling-stroke"/>')+'</g>'+
      '<image href="'+esc(p.foto)+'" width="100" height="100" preserveAspectRatio="none" clip-path="url(#recorte)"/></g></svg>';
    l.insertBefore(caja.firstChild,ref);
  }
  var v=$("#ver-todo"); if(v) v.hidden=false;
}
function elegirCapa(i){
  var repetida=i===est.capa && $(".lienzo.enfocado");
  parar(); if(restaurar) restaurar();
  est.capa=i; est.capas[est.pieza+"-"+i]=1; guardar();
  $$("[data-capa]").forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.capa===i)});
  $$(".p2 .tarjeta").forEach(function(t){t.classList.toggle("activa",t.id==="capa"+i)});
  var t=$("#capa"+i);
  if(window.matchMedia("(max-width:980px)").matches){
    var r=t.getBoundingClientRect();
    var lz=$(".lienzo").getBoundingClientRect();
    if(lz.bottom<120) $(".lienzo").scrollIntoView({block:"start",behavior:"smooth"});
  }
  if(repetida) quitarFoco(); else enfocar(i);
  lineas();
}
function mmss(s){s=Math.floor(s||0);return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
/* Zona de cada capa: la parte de la foto más cercana a su punto. */
function zona(pts,i){
  var poli=[[0,0],[100,0],[100,150],[0,150]], a=[pts[i][0],pts[i][1]*1.5];
  pts.forEach(function(q,j){
    if(j===i) return;
    var b=[q[0],q[1]*1.5], n=[b[0]-a[0],b[1]-a[1]], m=((a[0]+b[0])*n[0]+(a[1]+b[1])*n[1])/2, sale=[];
    poli.forEach(function(P1,k){
      var P2=poli[(k+1)%poli.length], d1=P1[0]*n[0]+P1[1]*n[1]-m, d2=P2[0]*n[0]+P2[1]*n[1]-m;
      if(d1<=0) sale.push(P1);
      if(d1*d2<0){var t=d1/(d1-d2);sale.push([P1[0]+(P2[0]-P1[0])*t,P1[1]+(P2[1]-P1[1])*t])}
    });
    poli=sale;
  });
  return "polygon("+poli.map(function(v){return v[0].toFixed(2)+"% "+(v[1]/1.5).toFixed(2)+"%"}).join(",")+")";
}
var parar=function(){};
var restaurar=null;
/* Sonido de prueba sintetizado: murmullo de fondo y una nota por capa. */
function sonidoPrueba(){
  var AC=window.AudioContext||window.webkitAudioContext; if(!AC) return null;
  var ctx=new AC(), n=ctx.sampleRate*2, buf=ctx.createBuffer(1,n,ctx.sampleRate), d=buf.getChannelData(0), v=0;
  for(var i=0;i<n;i++){v=(v+0.02*(Math.random()*2-1))/1.02;d[i]=v*3}
  var src=ctx.createBufferSource(), f=ctx.createBiquadFilter(), g=ctx.createGain();
  src.buffer=buf;src.loop=true;f.type="lowpass";f.frequency.value=600;g.gain.value=.25;
  src.connect(f);f.connect(g);g.connect(ctx.destination);src.start();
  return {ctx:ctx, nota:function(i){
    var o=ctx.createOscillator(), e=ctx.createGain(), t=ctx.currentTime;
    o.frequency.value=[262,294,330,392,440,523][i%6];
    e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(.18,t+.03);e.gain.exponentialRampToValueAtTime(.0001,t+1.4);
    o.connect(e);e.connect(ctx.destination);o.start(t);o.stop(t+1.5);
  }};
}
function conectarAudio(p){
  var a=$("#son"), play=$("#play"), barra=$("#barra"), sub=$("#sub"), lienzo=$(".lienzo");
  var synth=null, reloj=null, t=0, DUR=18, puestas=0, trozos=[];
  if(p.foto){
    var pts=p.cubiertas.map(function(c){return c.punto}), ref=$(".punto",lienzo);
    pts.forEach(function(q,i){
      var d=document.createElement("div"); d.className="trozo";
      d.style.setProperty("--dx",((q[0]-50)*.9).toFixed(0)+"px"); d.style.setProperty("--dy",((q[1]-50)*.9).toFixed(0)+"px");
      d.innerHTML='<img src="'+esc(p.foto)+'" alt="" style="clip-path:'+zona(pts,i)+'">';
      lienzo.insertBefore(d,ref); trozos.push(d);
    });
  }
  function armar(n){
    lienzo.classList.toggle("armando",n!==null);
    trozos.forEach(function(d,i){d.classList.toggle("puesto",n!==null&&i<n)});
    $$(".punto",lienzo).forEach(function(b,i){b.classList.toggle("puesto",n!==null&&i<n)});
  }
  function avance(seg,dur){
    barra.value=dur?seg/dur*100:0;
    if(!trozos.length||!dur) return;
    var n=Math.min(6,Math.floor(seg/dur*6.6)+1);
    if(n!==puestas){
      puestas=n; armar(n);
      est.capa=n-1; est.capas[est.pieza+"-"+(n-1)]=1;
      if(!quieto()&&$(".edificio").animate) $(".edificio").animate([{transform:"none"},{transform:"scale(1.025,1.05)"},{transform:"none"}],{duration:520,easing:"ease-out"});
      $$("[data-capa]").forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.capa===n-1)});
      $$(".p2 .tarjeta").forEach(function(c){c.classList.toggle("activa",c.id==="capa"+(n-1))});
      lineas(); if(synth) synth.nota(n-1);
    }
  }
  function boton(sonando){if(sonando)quitarFoco();play.textContent=sonando?"❚❚":"▶";play.setAttribute("aria-label",sonando?"Pausar":"Reproducir y armar el grafiti")}
  function final(){barra.value=0;puestas=0;armar(null);boton(false)}
  restaurar=function(){t=0;puestas=0;barra.value=0;armar(null);sub.textContent="";if(a)a.currentTime=0};
  if(a){
    play.onclick=function(){
      est.sonidos[est.pieza]=1;
      if(a.paused){puestas=0;a.play().catch(function(){sub.textContent="No se pudo reproducir el audio."})} else a.pause();
    };
    a.onplay=function(){boton(true);avance(a.currentTime,a.duration)};
    a.onpause=function(){boton(false)};
    a.onended=final;
    a.ontimeupdate=function(){
      avance(a.currentTime,a.duration);
      $("#tiempo").textContent=mmss(a.currentTime)+" / "+mmss(a.duration);
      var x="";(p.subtitulos||[]).forEach(function(l){if(a.currentTime>=l.segundo)x=l.texto});
      if(sub.textContent!==x) sub.textContent=x;
    };
    a.onerror=function(){play.disabled=true;sub.textContent="No se encontró el archivo de audio."};
    barra.oninput=function(){if(a.duration)a.currentTime=barra.value/100*a.duration};
    parar=function(){a.pause()};
  } else {
    var frenar=function(){clearInterval(reloj);reloj=null;if(synth)synth.ctx.suspend();boton(false)};
    var cerrar=function(){frenar();if(synth){synth.ctx.close();synth=null}};
    var pinta=function(){
      avance(t,DUR);$("#tiempo").textContent=mmss(t)+" / "+mmss(DUR)+" (sonido de prueba)";
      sub.textContent="[Sonido de prueba: murmullo y una nota por capa] "+p.cubiertas[Math.max(0,puestas-1)].titulo;
    };
    play.onclick=function(){
      est.sonidos[est.pieza]=1;
      if(reloj){frenar();return}
      if(!synth){synth=sonidoPrueba();puestas=0} else synth.ctx.resume();
      boton(true); pinta();
      reloj=setInterval(function(){
        t+=.25;
        if(t>=DUR){t=0;cerrar();final();sub.textContent="";return}
        pinta();
      },250);
    };
    barra.oninput=function(){t=barra.value/100*(DUR-.25);pinta()};
    parar=cerrar;
  }
}

/* ───── Paso 3 ───── */
/* Edificio pequeño que crece y se pinta con cada etapa del proceso. */
function bloque(i,p){
  var h=8+i*12, y=48-h, t=(i+1)*25, mez=function(c){return 'fill:color-mix(in srgb,'+c+' '+t+'%,#343741)'};
  function pol(a,c){return '<polygon points="'+a+'" style="'+mez(c)+'" stroke="#f2f2f4" stroke-opacity=".35"/>'}
  return '<svg viewBox="0 0 46 62" aria-hidden="true" style="animation-delay:'+(.5+i*.18)+'s">'+pol('1,'+y+' 23,'+(y+12)+' 23,60 1,48','var(--amarillo)')+pol('23,'+(y+12)+' 45,'+y+' 45,48 23,60','var(--lado)')+pol('23,'+(y-12)+' 45,'+y+' 23,'+(y+12)+' 1,'+y,'var(--techo)')+'</svg>';
}
function paso3(){
  var p=P[est.pieza], hay=p.foto&&p.imagenProceso;
  est.x=50;
  var col=hay&&p.collage, NOM=p.etapasNombres||ETAPAS;
  var marcas=(p.marcas||[]).map(function(m,i){return '<span class="marca-n" style="left:'+m[0]+'%;top:'+m[1]+'%">'+(i+1)+'</span>'}).join("");
  var rotulos=col?marcas:ETAPAS.map(function(e,i){return '<span class="rotulo" style="top:'+(i===0?2:i*25+1.5)+'%"><em>'+(i+1)+'</em>'+e+'</span>'}).join("");
  vista.innerHTML=
   '<div class="p3'+(col?' con-collage" style="--prop:'+esc(p.collageProporcion||"1 / 1")+';--enc:'+esc(p.fotoEncuadre||"50% 50%")+";":'" style="')+colores(p)+'"><div class="col">'+
     '<article class="tarjeta"><h3><span class="num">←</span>Hoy: la obra resuelta</h3><p>Es lo que el transeúnte encuentra en el muro: la obra terminada, con su desgaste y su entorno. Al verla ya resuelta, el trabajo que hay detrás se vuelve <strong>invisible</strong>.</p></article>'+
     '<article class="tarjeta" style="--c:var(--azul)"><h3><span class="num">↔</span>Qué hace la cortinilla</h3><p>Arrastra la línea hacia la izquierda para descubrir el proceso. Ver '+(col?'la obra y su construcción <strong>en el mismo marco</strong>':'ambos en el <strong>mismo encuadre</strong>')+' muestra que lo que parece un golpe de aerosol puede leerse como una secuencia de decisiones de dibujo, color y luz.</p></article></div>'+
   '<div class="centro">'+(hay?
     '<div class="edificio"><i class="charco"></i><div class="cortina" id="cortina"><img src="'+esc(p.fotoHoy||p.foto)+'" alt="Hoy: '+esc(p.fotoAlt)+'"><div class="capa"><img src="'+esc(p.imagenProceso)+'" alt="Proceso: '+esc(p.procesoAlt)+'">'+rotulos+'</div><span class="hoy">● Hoy</span><div class="division" aria-hidden="true"></div></div></div>'+
     (col?'<div class="ampliar"><button class="btn" id="ampliar">Ver collage en grande</button></div><dialog class="grande" id="grande" aria-label="Collage del proceso"><button class="btn cerrar" id="cerrar">✕ Cerrar</button><div class="marco"><img src="'+esc(p.imagenProceso)+'" alt="'+esc(p.procesoAlt)+'">'+marcas+'</div></dialog>':"")
     :'<div class="lienzo">'+vacio()+'</div>')+'</div>'+
   '<div class="col"><article class="tarjeta" style="--c:var(--rojo)"><h3><span class="num">→</span>Proceso: cuatro tiempos</h3><dl class="etapas">'+
     NOM.map(function(e,i){return '<div>'+bloque(i,p)+'<dt>'+(i+1)+' '+e+'</dt><dd>'+o(p.etapas[i],"Por documentar.")+'</dd></div>'}).join("")+'</dl></article>'+
     '<div class="nota"><b>Origen del proceso: '+o(p.procesoTipo)+'</b><p>'+o(p.procesoNota,"Falta indicar si es un registro real o una reconstrucción.")+'</p></div></div></div>'+
   '<div class="fila"><button class="btn" data-ir="1">← Capas</button>'+
   (hay?'<label class="deslizador">Hoy <input type="range" id="corte" min="0" max="100" value="50" aria-label="Cortinilla: posición de la línea entre Hoy y Proceso"> Proceso</label>':"")+
   '<button class="btn prim derecha" data-ir="3">Continuar →</button></div>';
  if(!hay) return;
  if(col){
    var gr=$("#grande");
    $("#ampliar").onclick=function(){gr.showModal();gr.scrollTop=0};
    $("#cerrar").onclick=function(){gr.close()};
    gr.addEventListener("click",function(e){if(e.target===gr)gr.close()});
  }
  var caja=$("#cortina"), r=$("#corte");
  var hoy=$(".hoy",caja);
  function mover(x){
    hoy.hidden=x<(caja.clientWidth>450?18:26);
    est.x=Math.max(0,Math.min(100,x)); caja.style.setProperty("--x",est.x+"%"); caja.parentNode.style.setProperty("--x",est.x+"%"); r.value=est.x;
    r.setAttribute("aria-valuetext",Math.round(100-est.x)+" % del proceso visible");
  }
  function desde(e){var b=caja.getBoundingClientRect();mover((e.clientX-b.left)/b.width*100)}
  var tocado=false, activo=false;
  function uso(){tocado=true;if(!est.procesos[est.pieza]){est.procesos[est.pieza]=1;guardar()}}
  r.oninput=function(){uso();mover(+r.value)};
  caja.addEventListener("pointerdown",function(e){uso();activo=true;caja.setPointerCapture(e.pointerId);desde(e)});
  caja.addEventListener("pointermove",function(e){if(activo)desde(e)});
  caja.addEventListener("pointerup",function(){activo=false});
  caja.addEventListener("pointercancel",function(){activo=false});
  if(quieto()){mover(50);return}
  /* Entrada: el edificio sube pintado y la cortina se abre sola hasta la mitad. */
  mover(100);
  var t0=performance.now()+1100;
  requestAnimationFrame(function paso(t){
    if(tocado||!caja.isConnected) return;
    var a=Math.max(0,Math.min(1,(t-t0)/1100)); mover(100-50*(1-Math.pow(1-a,3)));
    if(a<1) requestAnimationFrame(paso);
  });
}

/* ───── Paso 4: darle significado a cada grafiti y llevarse su tarjeta ───── */
/* El orden no se cambia: los enlaces compartidos guardan el número de cada opción. */
var TIPOS=[
  {n:"político",     d:"Toma posición y reclama",             c:"#ff6b5c", f:"protesta"},
  {n:"histórico",    d:"Recuerda un hecho o una época",       c:"#e0a45e", f:"recuerda su historia"},
  {n:"de memoria",   d:"Honra a alguien o nombra una herida", c:"#f2c230", f:"no olvida"},
  {n:"de identidad", d:"Muestra raíces, pueblos y cultura",   c:"#ff7ab8", f:"muestra sus raíces"},
  {n:"ambiental",    d:"Defiende la tierra y el agua",        c:"#6fd07f", f:"defiende su tierra"},
  {n:"educativo",    d:"Enseña algo a quien pasa",            c:"#5cb8f5", f:"enseña"},
  {n:"conceptual",   d:"Habla con símbolos e ideas",          c:"#b79bff", f:"habla en símbolos"},
  {n:"artístico",    d:"Busca ante todo la forma y el color", c:"#4fd6cf", f:"se pinta a sí misma"},
  {n:"de resistencia",d:"Se planta y no se deja borrar",      c:"#ff9950", f:"resiste"}
];
var MAX_TIPOS=4;
/* Cada emoción tiene su color; se ve en las preguntas y en la tarjeta. */
var TONO_SIENTE=["#f2c230","#6fd07f","#b79bff","#ff6b5c","#5cb8f5","#ff9ac5","#ff9950","#4fd6cf"];
var SIENTE=["Orgullo","Esperanza","Nostalgia","Rabia","Tristeza","Ternura","Asombro","Respeto"];
/* La pregunta que conecta con la tesis: grafiti y patrimonio. */
var FUTURO=[
  {n:"Protegerlo como patrimonio", f:"Lo protegería como patrimonio"},
  {n:"Guardarlo en un archivo",    f:"Lo guardaría en un archivo"},
  {n:"Dejar que la calle decida",  f:"Dejaría que la calle decida"},
  {n:"Darle el muro a otra voz",   f:"Le daría el muro a otra voz"}
];
function cuenta(ob){return Object.keys(ob||{}).length}
/* Lectura de un grafiti: t tipos, m mensaje, e elemento, c color, s emoción, h futuro, f frase propia, d fecha. */
function lecturaDe(i){return completa(est.lecturas[i]||(est.lecturas[i]={}))}
function completa(l){["m","e","c","s","h"].forEach(function(k){if(l[k]===undefined)l[k]=null});l.t=l.t||[];l.f=l.f||"";return l}
function tiene(l){return !!l&&(completa(l).t.length>0||!!l.f||["m","e","c","s","h"].some(function(k){return l[k]!==null}))}
function leidas(ls){return P.map(function(p,i){return i}).filter(function(i){return P[i].tarjeta&&tiene(ls[i])})}
function unir(a){return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" y "+a[a.length-1]}
function frase(l){return l&&l.t.length?["Leí una ciudad","que "+unir(l.t.map(function(k){return TIPOS[k].f}))]:["Leí un muro","que me habló"]}
function fraseGeneral(ls){
  var a=leidas(ls), n={}, m=-1; if(a.length===1) return frase(ls[a[0]]);
  a.forEach(function(i){ls[i].t.forEach(function(k){n[k]=(n[k]||0)+1;if(m<0||n[k]>n[m])m=k})});
  return m<0?["Recorrí una ciudad","que habla en sus muros"]:["Leí una ciudad","que "+TIPOS[m].f];
}
function cifras(L){
  function u(n,a,b){return [n,n===1?a:b]}
  return [u(cuenta(L.vistas),"grafiti recorrido","grafitis recorridos"),u(L.capas,"capa leída","capas leídas"),u(L.procesos,"proceso visto","procesos vistos"),u(L.sonidos,"sonido","sonidos")].filter(function(a){return a[0]});
}
/* Recorte cuadrado de un detalle: p es el centro en %, z el ancho en %. */
function detalle(x){return '<span class="lupa"><img alt="" src="'+esc(x.foto)+'" style="width:'+(10000/x.z)+'%;transform:translate(-'+x.p[0]+'%,-'+x.p[1]+'%)"></span>'}

function paso4(){
  est.turno=P[est.pieza].tarjeta?est.pieza:Math.max(0,siguiente());
  vista.innerHTML=
   '<div class="p4"><section><h2>Antes era un grafiti.<br>Ahora, <em>¿qué lees?</em></h2>'+
   '<p>Dale tu significado al grafiti que recorriste. Su tarjeta queda en tu biblioteca, y cada grafiti nuevo suma otra.</p>'+
   '<div class="turnos" role="group" aria-label="Elegir grafiti">'+P.map(function(p,i){
     return '<button data-turno="'+i+'"'+(p.tarjeta?"":" disabled")+'><span class="marco">'+(p.foto?'<img src="'+esc(p.muro||p.foto)+'" alt="">':vacio("Por documentar"))+'</span><span>'+(i+1)+'. '+esc(p.titulo)+'</span><b></b></button>';
   }).join("")+'</div><div id="preguntas"></div></section>'+
   '<div class="col-tarjeta"><section class="recuerdo"><h2>Tu tarjeta</h2><img id="tarjeta" alt="Vista previa de tu tarjeta">'+
   '<label for="firma">Nombre en la tarjeta (opcional)<input id="firma" maxlength="28" autocomplete="off" value="'+esc(est.firma||est.nombre)+'"></label>'+
   '<button class="btn prim" id="guardar">Guardar imagen</button><button class="btn" id="dedicar">Dedicar a alguien</button><button class="btn" data-ir="5">Ver mi biblioteca</button>'+
   '<p class="mini" id="guardado" aria-live="polite" style="margin:0"></p><p class="mini" style="margin:0">'+(est.usuario?"Se guarda sola en tu biblioteca.":"Estás sin usuario y se pierde al cerrar la página. ")+(est.usuario?"":'<button class="enlace" data-cuenta="crear">Crear mi usuario</button> <button class="enlace" data-cuenta="entrar">Ya tengo una cuenta</button>')+'</p></section></div>'+
   '<div class="notas"><article><h3>Patrimonio que se borra</h3><p>El grafiti es efímero: puede cubrirse, lavarse o cambiar de un día a otro. Este recorrido busca ser un <strong>archivo</strong> de esos muros.</p></article>'+
   '<article><h3>Autores y créditos</h3><p>Cada pieza se acompaña del nombre o seudónimo de quien la pintó.</p></article>'+
   '<article><h3>Seguir leyendo la calle</h3><p>Lo que aprendiste sirve en cualquier muro: fíjate en la línea, el color, la letra y cómo conversa con la fachada.</p></article></div></div>';
  $("#firma").oninput=function(){est.firma=this.value;luego()};
  $("#guardar").onclick=function(){bajarTarjeta("t"+est.turno,est.turno,$("#guardado"))};
  $("#dedicar").onclick=function(){dedicar(est.turno)};
  pintarTurno();
}
var esperaTarjeta=0;
function luego(){clearTimeout(esperaTarjeta);esperaTarjeta=setTimeout(function(){guardar();verTarjeta()},350)}
function siguiente(){
  for(var k=1;k<=P.length;k++){var i=(est.turno+k)%P.length;if(P[i].tarjeta&&!tiene(est.lecturas[i]))return i}
  return -1;
}
/* Preguntas del grafiti elegido. Las opciones salen del campo "tarjeta" de datos.js. */
function pintarTurno(){
  var i=est.turno, p=P[i], T=p.tarjeta, l=lecturaDe(i);
  function grupo(id,titulo,ayuda,cuerpo){return '<fieldset class="pregunta '+id+'"><legend>'+titulo+(ayuda?' <small>'+ayuda+'</small>':"")+'</legend><div>'+cuerpo+'</div>'}
  $("#preguntas").innerHTML=
    grupo("tipos","¿Qué tipo de grafiti es "+esc(p.titulo)+"?","Elige hasta "+MAX_TIPOS,TIPOS.map(function(t,k){return '<button data-tipo="'+k+'" style="--c:'+t.c+'"><b>Grafiti '+t.n+'</b><span>'+t.d+'</span></button>'}).join(""))+'<p class="mini" id="guia-dice" aria-live="polite"></p></fieldset>'+
    grupo("mensajes","¿Qué mensaje te deja?","",T.mensajes.map(function(m,k){return '<button data-resp="m" data-v="'+k+'">'+esc(m)+'</button>'}).join(""))+'</fieldset>'+
    grupo("elementos","¿Qué elemento te gustó más?","",T.elementos.map(function(x,k){return '<button data-resp="e" data-v="'+k+'">'+detalle(x)+esc(x.n)+'</button>'}).join(""))+'</fieldset>'+
    grupo("tonos","¿Con qué color te quedas?","Pinta tu tarjeta",T.colores.map(function(x,k){return '<button data-resp="c" data-v="'+k+'"><i style="background:'+esc(x.c)+'"></i>'+esc(x.n)+'</button>'}).join(""))+'</fieldset>'+
    grupo("sentir","¿Qué te hizo sentir?","",SIENTE.map(function(x,k){return '<button data-resp="s" data-v="'+k+'" style="--c:'+TONO_SIENTE[k]+'">'+x+'</button>'}).join(""))+'</fieldset>'+
    grupo("futuro","¿Qué debería pasar con este grafiti?","",FUTURO.map(function(x,k){return '<button data-resp="h" data-v="'+k+'">'+x.n+'</button>'}).join(""))+'</fieldset>'+
    '<div class="pregunta"><label for="propia">¿Qué significa para ti? <small>Opcional</small></label><textarea id="propia" rows="2" maxlength="110" placeholder="Para mí, este grafiti…">'+esc(l.f)+'</textarea></div>'+
    '<div class="fila" id="sigue"></div>';
  $("#propia").oninput=function(){fechar();lecturaDe(est.turno).f=this.value;marcar();luego()};
  marcar(); verTarjeta();
}
function marcar(aviso){
  var l=lecturaDe(est.turno), sig=siguiente(), n=leidas(est.lecturas).length, tot=P.filter(function(p){return p.tarjeta}).length;
  $$(".turnos [data-turno]").forEach(function(b){
    var k=+b.dataset.turno, x=tiene(est.lecturas[k]);
    b.setAttribute("aria-pressed",k===est.turno); b.classList.toggle("hecho",x); if(P[k].tarjeta){b.classList.toggle("falta",!x&&!est.visitadas[k]);$("b",b).textContent=x?"Con tarjeta":est.visitadas[k]||k===est.turno?"Sin tarjeta":"Por recorrer"}
  });
  $$("[data-tipo]").forEach(function(b){b.setAttribute("aria-pressed",l.t.indexOf(+b.dataset.tipo)>-1)});
  $$("[data-resp]").forEach(function(b){b.setAttribute("aria-pressed",l[b.dataset.resp]===+b.dataset.v)});
  $("#guia-dice").textContent=aviso||(l.t.length?"La guía propone: "+(P[est.turno].categoria||"por confirmar")+". Tu lectura también vale.":"");
  $("#sigue").innerHTML='<p>'+n+' de '+tot+' grafitis con tarjeta</p>'+(sig>-1&&sig!==est.turno?'<button class="btn derecha" data-turno="'+sig+'">Siguiente: '+esc(P[sig].titulo)+'</button>':"");
  pintarSesion();
}
function fechar(){lecturaDe(est.turno).d=new Date().toISOString()}
function elegirTipo(k){
  fechar(); var t=lecturaDe(est.turno).t, j=t.indexOf(k);
  if(j>-1) t.splice(j,1); else if(t.length<MAX_TIPOS) t.push(k); else {marcar("Ya elegiste "+MAX_TIPOS+". Quita uno para cambiarlo.");return}
  marcar(); guardar(); verTarjeta();
}
function responder(campo,v){fechar();var l=lecturaDe(est.turno);l[campo]=l[campo]===v?null:v;marcar();guardar();verTarjeta()}
function cambiarTurno(i,b){
  if(!est.visitadas[i]&&!tiene(est.lecturas[i])&&i!==est.turno){pedirRecorrido(i);return}
  est.pieza=i; var abajo=!b.closest(".turnos"); est.turno=i; pintarTurno();
  if(abajo){$('.turnos [data-turno="'+i+'"]').focus({preventScroll:true});$(".turnos").scrollIntoView({block:"start",behavior:quieto()?"auto":"smooth"})}
}

/* ───── La tarjeta: imagen de 1080 × 1350 dibujada en el navegador ───── */
var descargas=null, listas={}, turnoTarjeta=0;
if(window.claude&&claude.use) claude.use("downloads").then(function(d){descargas=d},function(){});
/* Abierta como archivo suelto, el navegador no deja exportar fotos locales: por eso existe js/fotos-locales.js. */
var locales=location.protocol==="file:"?new Promise(function(ok){var s=document.createElement("script");s.src="js/fotos-locales.js";s.onload=s.onerror=function(){ok(window.MUROS||{})};document.head.appendChild(s)}):null;
var cacheFoto={};
function imagen(src){return new Promise(function(ok){var m=new Image();m.onload=function(){ok(m)};m.onerror=function(){ok(null)};m.src=src})}
function cargarFoto(src){
  if(!src) return Promise.resolve(null);
  return cacheFoto[src]||(cacheFoto[src]=locales?locales.then(function(m){return m[src]?imagen(m[src]):null}):
    fetch(src).then(function(r){return r.blob()}).then(function(b){return imagen(URL.createObjectURL(b))}).catch(function(){return null}));
}
/* Aclara un color hasta que se lea sobre fondo oscuro. */
function legible(h){
  var c=[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)});
  function luz(){return c.reduce(function(s,v,i){v/=255;return s+[.2126,.7152,.0722][i]*(v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4))},0)}
  if(luz()<.03) return "#f2f2f4";
  while(luz()<.24) c=c.map(function(v){return Math.min(255,v+(255-v)*.08+1)});
  return "rgb("+c.map(Math.round).join()+")";
}
function dibujarTarjeta(i,l,firma,ded){
  var p=P[i], T=p.tarjeta, el=l.e===null?null:T.elementos[l.e], tono=l.c===null?null:T.colores[l.c], letra='Inter,system-ui,sans-serif';
  var fuentes=document.fonts&&document.fonts.load?Promise.all(["800 80px Inter","700 30px Inter","500 30px Inter"].map(function(f){return document.fonts.load(f)})).catch(function(){}):null;
  return Promise.all([cargarFoto(T.foto),cargarFoto(el&&el.foto),fuentes]).then(function(r){
    var foto=r[0], zoom=r[1], W=1080, H=1350, M=64, A=700, cv=document.createElement("canvas"), g=cv.getContext("2d");
    var color=tono?tono.c:"#f2c230", claro=legible(color);
    cv.width=W;cv.height=H;g.fillStyle="#0b0b0d";g.fillRect(0,0,W,H);
    function pon(peso,z){g.font=peso+" "+z+"px "+letra}
    function lineas(s,max){var out=[],a="";String(s).split(/\s+/).forEach(function(w){var b=a?a+" "+w:w;if(a&&g.measureText(b).width>max){out.push(a);a=w}else a=b});if(a)out.push(a);return out}
    /* Baja el tamaño hasta que el texto quepa en sus renglones y su ancho. */
    function cabe(s,peso,z,min,max,n){var a;for(;;z-=2){pon(peso,z);a=lineas(s,max);if(z<=min||(a.length<=n&&a.every(function(q){return g.measureText(q).width<=max})))return {a:a,z:z}}}
    function degradado(y0,y1,a,b){var d=g.createLinearGradient(0,y0,0,y1);d.addColorStop(0,a);d.addColorStop(1,b);g.fillStyle=d;g.fillRect(0,y0,W,y1-y0)}
    /* Tipos repartidos en uno o dos renglones */
    function chips(){
      var out=[],fila=[],x=0;pon(700,26);
      l.t.forEach(function(k){var w=g.measureText("Grafiti "+TIPOS[k].n).width+38;if(fila.length&&x+w>W-2*M){out.push(fila);fila=[];x=0}fila.push([k,x,w]);x+=w+10});
      if(fila.length) out.push(fila); return out;
    }
    /* El grafiti elegido */
    if(foto){
      var k=Math.max(W/foto.width,A/foto.height), sw=W/k, sh=A/k;
      g.drawImage(foto,(foto.width-sw)*T.encuadre[0]/100,(foto.height-sh)*T.encuadre[1]/100,sw,sh,0,0,W,A);
    }
    degradado(0,210,"rgba(11,11,13,.95)","rgba(11,11,13,0)");
    degradado(290,A,"rgba(11,11,13,0)","#0b0b0d"); g.fillStyle="#0b0b0d";g.fillRect(0,A-1,W,H-A+1);
    g.textAlign="left";g.fillStyle="#f2f2f4";pon(700,26);g.fillText("Graffiti y patrimonio en el centro histórico de Bogotá",M,58);
    g.fillStyle="#f2f2f4";pon(500,25);g.fillText("Un lenguaje que dialoga",M,92);
    /* Titular: se arma desde abajo para no tapar la obra */
    g.shadowColor="rgba(0,0,0,.85)";g.shadowBlur=18;
    var fr=frase(l), t=cabe(fr[1],800,80,46,W-2*M,l.t.length>3?3:2), alto=t.z*1.1, renglones=chips(), y=770-(Math.max(1,renglones.length)-1)*58-alto*(t.a.length-1);
    g.fillStyle="#f2f2f4";pon(800,t.z);g.fillText(fr[0],M,y-alto);
    g.fillStyle=claro;t.a.forEach(function(s,n){g.fillText(s,M,y+n*alto)});
    y-=alto+t.z+8;
    g.fillStyle="#f2f2f4";var nom=cabe(p.titulo,700,34,24,W-2*M,1);pon(700,nom.z);g.fillText(nom.a[0],M,y);g.shadowBlur=0;
    renglones.forEach(function(fila,n){
      y=800-(renglones.length-1-n)*58; pon(700,26);
      fila.forEach(function(q){
        g.fillStyle=TIPOS[q[0]].c;g.beginPath();if(g.roundRect)g.roundRect(M+q[1],y,q[2],48,24);else g.rect(M+q[1],y,q[2],48);g.fill();
        g.fillStyle="#141204";g.fillText("Grafiti "+TIPOS[q[0]].n,M+q[1]+19,y+33);
      });
    });
    y=l.t.length?896:840;
    /* Detalle favorito, en grande */
    var ancho=W-2*M;
    if(el&&zoom){
      var R=108, cx=W-M-R-12, cy=y+R-34, q=zoom.width*el.z/100;
      q=Math.min(q,zoom.width,zoom.height);
      var sx=Math.max(0,Math.min(zoom.width-q,zoom.width*el.p[0]/100-q/2)), sy=Math.max(0,Math.min(zoom.height-q,zoom.height*el.p[1]/100-q/2));
      g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();g.drawImage(zoom,sx,sy,q,q,cx-R,cy-R,2*R,2*R);g.restore();
      g.beginPath();g.arc(cx,cy,R,0,7);g.strokeStyle=claro;g.lineWidth=9;g.stroke();
      /* Leyenda bajo el detalle: el elemento y el color que eligió */
      g.textAlign="center";g.fillStyle="#f2f2f4";var le=cabe(el.n,700,25,18,2*R+76,1);pon(700,le.z);g.fillText(el.n,cx,cy+R+40);
      if(tono){g.fillStyle=claro;pon(700,22);g.fillText(tono.n,cx,cy+R+70)}
      g.textAlign="left";
      ancho-=2*R+76;
    }
    function bloque(rot,s,peso,z,n,col){
      g.fillStyle="#b4b6be";pon(500,24);if(rot)g.fillText(rot,M,y);else y-=28;
      var b=cabe(s,peso,z,24,ancho,n);g.fillStyle=col;pon(peso,b.z);b.a.slice(0,n).forEach(function(q,k){y+=b.z*(k?1.22:1.3);g.fillText(q,M,y)});y+=50;
    }
    if(ded){
      bloque("Dedicada a",ded.para,800,48,1,claro);
      if(ded.msg) bloque("",ded.msg,600,33,4,"#f2f2f4");
    }
    if(!ded&&l.m!==null) bloque("El mensaje que me deja",T.mensajes[l.m],700,l.f.trim()?34:46,l.f.trim()?2:4,"#f2f2f4");
    if(!ded&&l.f.trim()) bloque("Para mí",l.f.trim(),700,32,3,claro);
    if(!ded&&tono&&!el&&!(l.m!==null&&l.f.trim())) bloque("Me quedo con el color",tono.n,700,32,1,claro);
    /* Dos respuestas distintas, dos etiquetas: la emoción va rellena con su color; el futuro del grafiti, en contorno blanco */
    var px=M;
    function etiqueta(rot,txt,fondo){
      pon(700,27); var w=g.measureText(txt).width+44; pon(500,22); w=Math.max(w,g.measureText(rot).width);
      g.fillStyle="#b4b6be";g.fillText(rot,px,1200);
      pon(700,27); var c=g.measureText(txt).width+44;
      g.beginPath();if(g.roundRect)g.roundRect(px+1.5,1214,c,46,10);else g.rect(px+1.5,1214,c,46);
      if(fondo){g.fillStyle=fondo;g.fill()}else{g.strokeStyle="#f2f2f4";g.lineWidth=3;g.stroke()}
      g.fillStyle=fondo?"#141204":"#f2f2f4";g.fillText(txt,px+23,1246);
      px+=w+52;
    }
    if(l.s!==null) etiqueta("Me hizo sentir",SIENTE[l.s],TONO_SIENTE[l.s]);
    if(l.h!==null) etiqueta("Qué haría con este grafiti",FUTURO[l.h].n,null);
    /* Pie y paleta del mural: el color elegido ocupa más */
    g.fillStyle="#f2f2f4";pon(700,26);g.fillText((firma||"").trim()?(ded?"De ":"Lectura de ")+firma.trim():ded?"Con cariño":"Mi lectura de la calle",M,1306);
    g.textAlign="right";g.fillStyle="#b4b6be";pon(500,24);g.fillText(new Date(l.d||Date.now()).toLocaleDateString("es-CO",{day:"numeric",month:"long",year:"numeric"}),W-M,1306);
    var u=W/(T.colores.length+(tono?4:0)), bx=0;
    T.colores.forEach(function(c,n){var w=u*(l.c===n?5:1);g.fillStyle=c.c;g.fillRect(bx,1326,w+1,24);bx+=w});
    return cv;
  });
}
function textoTarjeta(i,l){
  var T=P[i].tarjeta;
  return P[i].titulo+". "+frase(l).join(" ")+"."+(l.t.length?" Tipo: "+unir(l.t.map(function(k){return "grafiti "+TIPOS[k].n}))+".":"")+(l.m!==null?" Mensaje: "+T.mensajes[l.m]:"")+(l.e!==null?" Elemento favorito: "+T.elementos[l.e].n.toLowerCase()+".":"")+(l.c!==null?" Color: "+T.colores[l.c].n.toLowerCase()+".":"")+(l.s!==null?" Sentí "+SIENTE[l.s].toLowerCase()+".":"")+(l.h!==null?" "+FUTURO[l.h].f+".":"")+(l.f.trim()?" Para mí: "+l.f.trim():"");
}
/* clave: "t0" es la tarjeta del grafiti 1; "d…" es una dedicada. */
function hacerTarjeta(clave,i,l,firma,im,vigente,ded){
  return dibujarTarjeta(i,completa(l),firma,ded).then(function(cv){return new Promise(function(ok){cv.toBlob(ok,"image/png")})}).then(function(b){
    if(!b||!im.isConnected||(vigente&&!vigente())) return;
    if(listas[clave]) URL.revokeObjectURL(listas[clave].url);
    listas[clave]={blob:b,url:URL.createObjectURL(b)}; im.src=listas[clave].url; im.alt="Tarjeta"+(ded?" dedicada a "+ded.para:"")+". "+textoTarjeta(i,l);
  }).catch(function(){var g=$("#guardado");if(g)g.textContent="No se pudo dibujar la tarjeta en este navegador."});
}
function verTarjeta(){
  var n=++turnoTarjeta, im=$("#tarjeta"); if(!im||est.paso!==3) return;
  hacerTarjeta("t"+est.turno,est.turno,lecturaDe(est.turno),est.firma||est.nombre,im,function(){return n===turnoTarjeta});
}
function nombreArchivo(i){return "mi-lectura-"+P[i].titulo.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g,function(s){return /[\u0300-\u036f]/.test(s)&&!/[^\u0300-\u036f]/.test(s)?"":"-"}).replace(/^-|-$/g,"")+".png"}
/* En celulares, y con la guía en tu propio sitio, abre el menú de compartir (WhatsApp, correo…). */
/* Donde el equipo no comparte imágenes: se envía el enlace, o se guarda la imagen para adjuntarla. */
function opcionesEnvio(clave,i,msg){
  var url=enlaceBase()+"#resumen"+codigoDe(i), txt="Mira mi lectura del grafiti "+P[i].titulo+": "+url;
  var d=ventana("cuenta-v",'<form><button type="button" class="cerrar-x" data-no aria-label="Cerrar">✕</button><h2 id="vt">Enviar esta tarjeta</h2><p>El enlace abre la tarjeta con tus opciones. Tu nombre y tu frase van solo en la imagen.</p>'+
    '<a class="btn prim" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(txt)+'">Enviar por WhatsApp</a>'+
    '<a class="btn" target="_blank" rel="noopener" href="mailto:?subject='+encodeURIComponent("Mi lectura de un grafiti de Bogotá")+'&body='+encodeURIComponent(txt)+'">Enviar por correo</a>'+
    '<button class="btn" type="button" data-copia>Copiar enlace</button><button class="btn" type="button" data-baja>Guardar imagen para adjuntarla</button><p class="mini" aria-live="polite"></p></form>');
  $("[data-copia]",d).onclick=function(){copiarTexto(url,$(".mini",d),"Enlace copiado.")};
  $("[data-baja]",d).onclick=function(){d.close();bajarTarjeta(clave,i,msg)};
}
function puedeEnviar(){
  if(window.claude||/claude/.test(location.hostname)||!navigator.canShare||!window.File) return false;
  try{return navigator.canShare({files:[new File(["x"],"x.png",{type:"image/png"})]})}catch(e){return false}
}
function enviarTarjeta(clave,i,msg){
  if(!puedeEnviar()){opcionesEnvio(clave,i,msg);return}
  var b=listas[clave]; if(!b) return;
  navigator.share({files:[new File([b.blob],nombreArchivo(i),{type:"image/png"})],title:P[i].titulo}).then(gracias,function(e){if(e.name!=="AbortError")msg.textContent="No se pudo enviar. Guarda la imagen y compártela."});
}
function bajarTarjeta(clave,i,msg){
  var A=nombreArchivo(i), mano="Mantén presionada la tarjeta, o haz clic derecho sobre ella, y elige guardar la imagen.", b=listas[clave];
  if(!b){msg.textContent="La tarjeta se está dibujando. Intenta de nuevo en un momento.";return}
  if(descargas){
    descargas.save({filename:A,data:b.blob}).then(function(){msg.textContent="Tarjeta guardada.";gracias()},function(e){msg.textContent=e&&e.code==="declined"?"No se guardó la tarjeta.":mano});
    return;
  }
  if(window.claude||/claude/.test(location.hostname)){msg.textContent=mano;return}
  var a=document.createElement("a");a.href=b.url;a.download=A;document.body.appendChild(a);a.click();a.remove();msg.textContent="Tarjeta guardada en tus descargas.";gracias();
}

/* ───── Resumen para compartir ───── */
/* El enlace lleva las opciones de cada grafiti (g), los recorridos (v) y las acciones (a).
   El nombre y la frase propia nunca van en el enlace: solo quedan en la imagen. */
function codigoDe(i){
  var l=lecturaDe(i); function n(v){return v===null?"x":v}
  return "-g"+(i+1)+"t"+l.t.join("")+"m"+n(l.m)+"e"+n(l.e)+"c"+n(l.c)+"s"+n(l.s)+"h"+n(l.h);
}
function codigoResumen(){
  var g=leidas(est.lecturas).map(codigoDe).join("");
  var v=Object.keys(est.visitadas).map(function(k){return +k+1}).join("");
  return "resumen"+g+(v?"-v"+v:"")+"-a"+[cuenta(est.capas),cuenta(est.procesos),cuenta(est.sonidos)].join("-");
}
var FORMA=/^resumen(?:-w([0-7]{1,3}))?(?:-l([0-7x]{1,9}))?((?:-g[1-9]t[0-8]{0,4}m[0-9x]e[0-9x]c[0-9x](?:s[0-9x]h[0-9x])?)*)(?:-v([1-9]{1,9}))?(?:-a(\d{1,2})-(\d{1,2})-(\d{1,2}))?$/;

/* ───── Aviso del paso 4: cada grafiti se recorre desde el mapa ───── */
function pedirRecorrido(i){
  var p=P[i], d=ventana("",'<img src="'+esc(p.muro||p.foto)+'" alt=""><div><h2 id="vt">'+(i+1)+'. '+esc(p.titulo)+'</h2><p>Para hacer su tarjeta, primero recórrelo: búscalo en el mapa, léelo por capas y mira su proceso.</p>'+
    '<div class="acciones"><button class="btn prim" data-si>Ir al mapa</button><button class="btn" data-no>Ahora no</button></div></div>');
  $("[data-si]",d).onclick=function(){d.close();llevarAlMapa(i)};
}
function llevarAlMapa(i){est.pieza=i;est.capa=0;est.aviso=false;est.presenta=true;ir(0)}

/* ───── Mi biblioteca ───── */
function biblioteca(){
  var con=leidas(est.lecturas), tot=P.filter(function(p){return p.tarjeta});
  function carta(clave,i,titulo,acciones){
    return '<article class="carta"><img data-clave="'+clave+'" alt="Tarjeta de '+esc(P[i].titulo)+'"><h3>'+titulo+'</h3><div class="acciones">'+acciones+'</div><p class="mini" aria-live="polite"></p></article>';
  }
  function b(accion,clave,txt,prim){return '<button class="'+(prim?"btn prim":"enlace")+'" data-bib="'+accion+'" data-clave-de="'+clave+'">'+txt+'</button>'}
  function envio(k){return b("bajar",k,"Guardar imagen",true)+'<button class="btn" data-bib="enviar" data-clave-de="'+k+'">Enviar</button>'}
  vista.innerHTML='<div class="bib"><div class="bib-cabeza"><div><h2>'+(est.usuario?"La biblioteca de "+esc(est.nombre):"Mi biblioteca")+'</h2><p>'+con.length+' de '+tot.length+' grafitis con tarjeta. '+(est.usuario?"Todo se guarda solo mientras recorres.":"Ingresa o crea tu usuario para que no se pierdan al cerrar la página.")+'</p></div>'+
    (est.usuario?"":'<div class="acciones"><button class="btn prim" data-cuenta="crear">Crear mi usuario</button><button class="btn" data-cuenta="entrar">Ya tengo una cuenta</button></div>')+'</div>'+
    '<div class="cartas">'+P.map(function(p,i){
      if(!p.tarjeta) return "";
      if(con.indexOf(i)>-1) return carta("t"+i,i,(i+1)+". "+esc(p.titulo),envio("t"+i)+b("dedicar","t"+i,"Dedicar")+b("editar","t"+i,"Editar")+b("enlace","t"+i,"Copiar enlace"));
      return '<article class="carta falta"><div class="hueco"><img src="'+esc(p.muro||p.foto)+'" alt=""><button class="btn" data-bib="recorrer" data-clave-de="t'+i+'">'+(est.visitadas[i]?"Hacer su tarjeta":"Recorrer en el mapa")+'</button></div><h3>'+(i+1)+'. '+esc(p.titulo)+'</h3></article>';
    }).join("")+'</div>'+
    '<section id="dedicadas"><h2>Dedicadas</h2>'+(est.dedicadas.length?'<div class="cartas">'+est.dedicadas.map(function(x){
      return carta("d"+x.id,x.i,"Para "+esc(x.para),envio("d"+x.id)+b("quitar","d"+x.id,"Quitar"));
    }).join("")+'</div>':'<p>Toca Dedicar en una tarjeta, escribe para quién es y se guarda aquí lista para enviar.</p>')+'</section><p class="credito">Gracias por hacer parte de esta lectura. '+CREDITO+'</p></div>';
  function de(clave){
    if(clave[0]==="t") return {i:+clave.slice(1),l:est.lecturas[clave.slice(1)],firma:est.firma||est.nombre};
    var x=est.dedicadas.filter(function(q){return "d"+q.id===clave})[0]; return x&&{i:x.i,l:x.l,firma:x.firma,ded:x};
  }
  $$("[data-clave]").reduce(function(antes,im){return antes.then(function(){
    var x=de(im.dataset.clave); return x&&im.isConnected&&hacerTarjeta(im.dataset.clave,x.i,x.l,x.firma,im,null,x.ded);
  })},Promise.resolve());
  $$("[data-bib]").forEach(function(n){n.onclick=function(){
    var k=n.dataset.claveDe, a=n.dataset.bib, i=de(k).i, msg=$(".mini",n.closest(".carta"));
    if(a==="bajar") bajarTarjeta(k,i,msg);
    else if(a==="enviar") enviarTarjeta(k,i,msg);
    else if(a==="dedicar") dedicar(i);
    else if(a==="editar"){est.pieza=i;ir(3)}
    else if(a==="recorrer"){if(est.visitadas[i]){est.pieza=i;ir(3)}else llevarAlMapa(i)}
    else if(a==="enlace") copiarTexto(enlaceBase()+"#resumen"+codigoDe(i),msg,"Enlace copiado. Lleva tus opciones, sin tu nombre ni tu frase.");
    else if(a==="quitar"){
      if(n.dataset.listo){est.quitadas.push(+k.slice(1));est.dedicadas=est.dedicadas.filter(function(q){return "d"+q.id!==k});guardar();biblioteca()}
      else {n.dataset.listo=1;n.textContent="Toca otra vez para quitar"}
    }
  }});
}
function copiarTexto(texto,msg,ok){
  function manual(){msg.textContent=texto}
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(function(){msg.textContent=ok},manual); else manual();
}

/* ───── Dedicar una tarjeta ───── */
function dedicar(i){
  var d=document.createElement("dialog"), espera=0, turno=0;
  d.className="ventana ancha"; d.setAttribute("aria-labelledby","vt");
  d.innerHTML='<img id="previa" alt="Vista previa de la dedicatoria"><form novalidate><h2 id="vt">Dedicar esta tarjeta</h2>'+
    '<label for="para">¿Para quién es?<input id="para" maxlength="24" autocomplete="off"></label>'+
    '<label for="dedica">Tu mensaje<textarea id="dedica" rows="3" maxlength="110" placeholder="Me acordé de ti cuando vi este muro…"></textarea></label>'+
    '<label for="de">De parte de<input id="de" maxlength="28" autocomplete="off" value="'+esc(est.firma||est.nombre)+'"></label>'+
    '<p class="error" role="alert"></p><div class="acciones"><button class="btn prim" type="submit">Guardar en mi biblioteca</button><button class="btn" type="button" data-no>Cancelar</button></div></form>';
  vista.appendChild(d);
  function arma(){return {id:Date.now(),i:i,para:$("#para",d).value.trim(),msg:$("#dedica",d).value.trim(),firma:$("#de",d).value.trim(),l:JSON.parse(JSON.stringify(lecturaDe(i)))}}
  function previa(){var n=++turno,x=arma();if(!x.para)x.para="…";hacerTarjeta("previa",i,x.l,x.firma,$("#previa",d),function(){return n===turno},x)}
  d.oninput=function(){clearTimeout(espera);espera=setTimeout(previa,300)};
  d.addEventListener("close",function(){d.remove()});
  $("[data-no]",d).onclick=function(){d.close()};
  $("form",d).onsubmit=function(e){
    e.preventDefault(); var x=arma();
    if(!x.para){$(".error",d).textContent="Escribe el nombre de la persona.";$("#para",d).focus();return}
    est.dedicadas.push(x); guardar(); d.close();
    if(est.paso===5) biblioteca(); else ir(5);
    pintarSesion(); $("#dedicadas").scrollIntoView({block:"start",behavior:quieto()?"auto":"smooth"});
    gracias();
  };
  d.showModal(); previa();
}

/* Con la guía en tu propio sitio usa esa dirección; si no, la de datos.js. */
function enlaceBase(){
  var h=location.hostname, propio=/^https?:/.test(location.protocol)&&!/claude|anthropic|localhost|^127\.|^192\.168\.|^10\./.test(h);
  return (propio||!G.enlace)?location.href.split("#")[0]:G.enlace;
}
function resumenVista(){
  var cod=location.hash.slice(1), m=FORMA.exec(cod); if(!m){cod=codigoResumen();m=FORMA.exec(cod)}
  var L={vistas:{},capas:+m[5]||0,procesos:+m[6]||0,sonidos:+m[7]||0}, ls={}, mia=cod===codigoResumen(), url=enlaceBase()+"#"+cod;
  (m[2]||"").split("").forEach(function(d,i){if(d!=="x"&&P[i]&&P[i].tarjeta)ls[i]={t:[+d],m:null,e:null,c:null,f:""}});
  (m[3]||"").replace(/g(\d)t(\d*)m(.)e(.)c(.)(?:s(.)h(.))?/g,function(_,i,t,me,e,c,se,h){
    var T=P[i-1]&&P[i-1].tarjeta; if(!T) return "";
    function v(d,a){return d!=="x"&&+d<a.length?+d:null}
    ls[i-1]={t:t.split("").map(Number),m:v(me,T.mensajes),e:v(e,T.elementos),c:v(c,T.colores),s:v(se||"x",SIENTE),h:v(h||"x",FUTURO),d:mia?est.lecturas[i-1].d:null,f:mia?est.lecturas[i-1].f:""}; return "";
  });
  (m[4]||"").split("").forEach(function(d){if(P[d-1])L.vistas[d-1]=true});
  var palabras=(m[1]||"").split("").filter(Boolean).map(function(d){return PALABRAS[+d]}), con=leidas(ls);
  var sin=P.map(function(p,i){return i}).filter(function(i){return P[i].tarjeta&&con.indexOf(i)<0});
  function dato(a,b){return b?'<dt>'+a+'</dt><dd>'+b+'</dd>':""}
  vista.innerHTML='<div class="resumen"><h2>'+esc(fraseGeneral(ls).join(" "))+'</h2><div class="cifras">'+cifras(L).map(function(a){return '<p><b>'+a[0]+'</b>'+a[1]+'</p>'}).join("")+'</div>'+
    (palabras.length?'<ul class="chips">'+palabras.map(function(w){return "<li>"+w+"</li>"}).join("")+'</ul>':"")+
    '<div class="compartir"><div class="fila"><button class="btn prim" id="copiar">Copiar enlace</button><button class="btn" id="copiar-texto">Copiar resumen en texto</button><button class="btn" data-ir="'+(mia?5:0)+'">'+(mia?"Volver a mi biblioteca":"Hacer mi propio recorrido")+'</button></div>'+
    '<p class="mini" id="guardado" aria-live="polite"></p><input id="enlace" readonly aria-label="Enlace de este recorrido" value="'+esc(url)+'">'+(mia?'<p class="mini">El enlace lleva tus opciones. Tu nombre y tu frase solo van en la imagen.</p>':"")+'</div>'+
    con.map(function(i){
      var p=P[i], T=p.tarjeta, l=ls[i];
      return '<article class="lectura-res"><img data-img="'+i+'" alt="Tarjeta de '+esc(p.titulo)+'"><div><h3>'+esc(p.titulo)+'</h3>'+
        '<p>'+l.t.map(function(k){return '<span class="tipo" style="--c:'+TIPOS[k].c+'">Grafiti '+TIPOS[k].n+'</span>'}).join(" ")+'</p>'+
        '<dl>'+dato("Mensaje",l.m!==null&&esc(T.mensajes[l.m]))+dato("Elemento",l.e!==null&&esc(T.elementos[l.e].n))+dato("Color",l.c!==null&&'<i class="muestra" style="background:'+esc(T.colores[l.c].c)+'"></i>'+esc(T.colores[l.c].n))+dato("Sintió",l.s!==null&&SIENTE[l.s])+dato("Qué haría",l.h!==null&&FUTURO[l.h].n)+dato("Para mí",esc(l.f))+
        dato("Autoría",o(p.autoria))+dato("Ubicación",o(p.ubicacion))+dato("Categoría en la guía",o(p.categoria))+'</dl>'+
        '<details><summary>Lectura por capas de la guía</summary><p>'+o(p.descripcion,"Descripción por documentar.")+'</p><ol>'+p.cubiertas.map(function(c){return '<li><strong>'+esc(c.titulo)+'.</strong> '+(c.texto?rico(c.texto):"Por documentar.")+'</li>'}).join("")+'</ol></details>'+
        '<button class="btn" data-baja="'+i+'">Guardar esta tarjeta</button><p class="mini" aria-live="polite"></p></div></article>';
    }).join("")+
    (sin.length?'<section><h3>'+(con.length?"Por leer":"Todavía no hay tarjetas")+'</h3><ul class="etiquetas">'+sin.map(function(i){return '<li>'+(i+1)+'. '+esc(P[i].titulo)+'</li>'}).join("")+'</ul></section>':"")+'</div>';
  /* Una tras otra, para no saturar el celular. */
  con.reduce(function(antes,i){return antes.then(function(){var im=$('[data-img="'+i+'"]');return im&&hacerTarjeta("r"+i,i,ls[i],mia?est.firma||est.nombre:"",im)})},Promise.resolve());
  $$("[data-baja]").forEach(function(b){b.onclick=function(){bajarTarjeta("r"+b.dataset.baja,+b.dataset.baja,b.nextSibling)}});
  var msg=$("#guardado");
  function copiar(texto,ok){
    function manual(){msg.textContent="No se pudo copiar solo. Selecciona el enlace y cópialo.";$("#enlace").select()}
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(function(){msg.textContent=ok},manual); else manual();
  }
  $("#copiar").onclick=function(){copiar(url,"Enlace copiado.")};
  $("#copiar-texto").onclick=function(){copiar(fraseGeneral(ls).join(" ")+".\n"+con.map(function(i){return (i+1)+". "+textoTarjeta(i,ls[i])}).join("\n")+"\n"+cifras(L).map(function(a){return a.join(" ")}).join(", ")+".\n"+url,"Resumen copiado.")};
}

/* ───── Navegación ───── */
var RENDER=[paso1,paso2,paso3,paso4,resumenVista,biblioteca];
function pie(i){
  var p=P[est.pieza];
  if(i===0) return "Mapa esquemático ilustrativo: ubicaciones por confirmar. "+(p.fotoNota||"");
  if(i===1) return "Lectura de dirección de arte: describe efectos visuales, no la intención del autor (por confirmar). Referencias: Chandler (2017); Kress y van Leeuwen (2021). "+(p.fotoNota||"");
  if(i===2) return (p.procesoNota||"Proceso por documentar.")+(p.autoria&&p.ubicacion?" Mural de "+p.autoria+", "+p.ubicacion+".":" Autoría y ubicación por confirmar.");
  return "Los tipos de grafiti son una lectura personal, no una clasificación oficial. Piezas y autorías pendientes de registro de campo.";
}
function mostrar(i,enfocar){
  parar(); parar=function(){};
  est.paso=i;
  if(i===1||i===2) est.visitadas[est.pieza]=true;
  var p=P[est.pieza];
  var obra=i===1||i===2;
  $("#titulo").textContent=obra?(est.pieza+1)+". "+p.titulo:i===5?"Mi biblioteca":i===4?"Resumen del recorrido":i===3?"Tu lectura":i<0?"Bienvenida":"Mapa de grafitis";
  $("#guia").textContent=obra?(i===1&&p.concepto?p.concepto:PASOS[i].guia):i===4?"Lo que leyó quien lo recorrió":i===0?PASOS[0].guia:"";
  /* La categoría acompaña a la obra en los pasos 2 y 3. La ubicación va solo en la ficha. */
  $("#etiqueta").textContent=obra?"Categoría: "+(p.categoria||"por confirmar"):""; $("#etiqueta").hidden=!obra;
  /* El paso 4, la biblioteca y el inicio ya traen su propio titular. */
  $("#cabeza").classList.toggle("oculta",i===3||i===5||i<0);
  $("#pie").textContent=i===5?"Las tarjetas son lecturas personales. Fotos con crédito y autorización de uso por confirmar.":i===4?"Las lecturas por capas son de dirección de arte, no la intención del autor. Autorías y ubicaciones por confirmar.":i<0?"":pie(i);
  $("#progreso").innerHTML=PASOS.map(function(s,j){var n=s.nombre.split(" ");return '<button data-ir="'+j+'" aria-label="Paso '+(j+1)+': '+s.nombre+'"'+(j===i?' aria-current="step"':"")+'><i>'+(j+1)+'</i><span>'+(n[1]==="sonora"?n[0]+'<em> '+n[1]+'</em>':s.nombre)+'</span></button>'}).join("");
  if(i<0) inicio(); else { RENDER[i](); if(i<4) guardar(); }
  pintarSesion();
  if(enfocar){window.scrollTo(0,0);$("#titulo").focus({preventScroll:true})}
}
function idDe(i){return i===5?"biblioteca":i===4?codigoResumen():i<0?"inicio":PASOS[i].id}
function ir(i){
  if(location.hash.slice(1)!==idDe(i)){ try{history.pushState(null,"","#"+idDe(i))}catch(e){} }
  mostrar(i,true);
}
function elegirPieza(i){
  est.pieza=i; est.capa=0;
  if(est.paso===0){
    $$("[data-pieza]").forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.pieza===i)});
    mapa.mover(); pintarFicha(); $("#pie").textContent=pie(0);
  }
}
document.addEventListener("click",function(e){
  var m=$("#sesion details[open]"); if(m&&!m.contains(e.target)) m.open=false;
  var b=e.target.closest("button"); if(!b) return;
  var d=b.dataset;
  if(d.ir!==undefined) ir(+d.ir);
  else if(d.cuenta!==undefined) pedirCuenta(d.cuenta);
  else if(d.pieza!==undefined) elegirPieza(+d.pieza);
  else if(d.volver!==undefined){est.pieza=+d.volver;est.capa=0;ir(0)}
  else if(d.capa!==undefined) elegirCapa(+d.capa);
  else if(d.zoom!==undefined){est.zoom=Math.max(.85,Math.min(2,est.zoom*+d.zoom));mapa.mover()}
  else if(d.giro!==undefined){est.ang=(Math.round((est.ang-Math.PI/4)/(Math.PI/2))+1)*Math.PI/2+Math.PI/4;mapa.mover()}
  else if(d.turno!==undefined) cambiarTurno(+d.turno,b);
  else if(d.tipo!==undefined) elegirTipo(+d.tipo);
  else if(d.resp!==undefined) responder(d.resp,+d.v);
});
function deHash(){if(/^resumen/.test(location.hash.slice(1)))return 4;if(location.hash==="#biblioteca")return 5;return PASOS.map(function(s){return s.id}).indexOf(location.hash.slice(1))}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&est.paso===1)quitarFoco()});
window.addEventListener("popstate",function(){mostrar(deHash(),false)});
window.addEventListener("hashchange",function(){if(deHash()!==est.paso)mostrar(deHash(),false)});
window.addEventListener("resize",function(){if(est.paso===0)mapa.mover();if(est.paso===1)lineas()});
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){if(est.paso===1)lineas()});
$("#privacidad").textContent=CUENTAS.nube?"Prototipo sin validación. Tu usuario y tus respuestas se guardan en línea; puedes borrarlos en Mi cuenta.":"Prototipo sin validación; no envía datos. Tu usuario y tus tarjetas se guardan solo en este navegador.";
CUENTAS.sesion().then(function(u){if(u){recibir(u,false);if(u.pendiente){fusionar(u.pendiente);guardar()}}},function(){}).then(function(){mostrar(deHash(),false)});
})();
