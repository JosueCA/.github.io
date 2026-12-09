(function () {
  document.documentElement.classList.add('visor-js');

  var textos = {
    es: { cerrar: 'Cerrar', anterior: 'Anterior', siguiente: 'Siguiente', visor: 'Visor de imágenes' },
    en: { cerrar: 'Close', anterior: 'Previous', siguiente: 'Next', visor: 'Image viewer' },
    fr: { cerrar: 'Fermer', anterior: 'Précédente', siguiente: 'Suivante', visor: "Visionneuse d'images" },
    it: { cerrar: 'Chiudi', anterior: 'Precedente', siguiente: 'Successiva', visor: 'Visualizzatore di immagini' },
    de: { cerrar: 'Schließen', anterior: 'Zurück', siguiente: 'Weiter', visor: 'Bildbetrachter' }
  };
  var t = textos[(document.documentElement.lang || 'es').slice(0, 2)] || textos.es;

  var visor, imagen, pie, contador, tira, btnAnterior, btnSiguiente;
  var items = [];
  var actual = 0;
  var abierto = false;
  var conHistorial = false;
  var foco = null;

  function crear(etiqueta, clase, padre) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (padre) padre.appendChild(el);
    return el;
  }

  function boton(clase, texto, etiqueta, padre, accion) {
    var b = crear('button', clase, padre);
    b.type = 'button';
    b.innerHTML = texto;
    b.setAttribute('aria-label', etiqueta);
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      accion();
    });
    return b;
  }

  function construir() {
    visor = crear('div', 'visor', document.body);
    visor.setAttribute('role', 'dialog');
    visor.setAttribute('aria-modal', 'true');
    visor.setAttribute('aria-label', t.visor);
    visor.hidden = true;

    var barra = crear('div', 'visor-barra', visor);
    contador = crear('span', 'visor-contador', barra);
    boton('visor-cerrar', '&times;', t.cerrar, barra, cerrar);

    var escena = crear('div', 'visor-escena', visor);
    imagen = crear('img', 'visor-imagen', escena);
    imagen.alt = '';
    btnAnterior = boton('visor-nav visor-anterior', '&#8249;', t.anterior, escena, anterior);
    btnSiguiente = boton('visor-nav visor-siguiente', '&#8250;', t.siguiente, escena, siguiente);

    pie = crear('p', 'visor-pie', visor);
    tira = crear('div', 'visor-tira', visor);

    escena.addEventListener('click', function (e) {
      if (e.target === escena) cerrar();
    });

    var inicioX = null, inicioY = null;
    escena.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { inicioX = null; return; }
      inicioX = e.touches[0].clientX;
      inicioY = e.touches[0].clientY;
    }, { passive: true });
    escena.addEventListener('touchend', function (e) {
      if (inicioX === null) return;
      var dx = e.changedTouches[0].clientX - inicioX;
      var dy = e.changedTouches[0].clientY - inicioY;
      inicioX = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) siguiente(); else anterior();
      } else if (dy > 80 && Math.abs(dy) > Math.abs(dx) * 1.5) {
        cerrar();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!abierto) return;
      if (e.key === 'Escape') cerrar();
      else if (e.key === 'ArrowLeft') anterior();
      else if (e.key === 'ArrowRight') siguiente();
      else if (e.key === 'Home') mostrar(0);
      else if (e.key === 'End') mostrar(items.length - 1);
      else if (e.key === 'Tab') atraparFoco(e);
    });

    window.addEventListener('popstate', function () {
      if (abierto) {
        conHistorial = false;
        cerrar();
      }
    });
  }

  function atraparFoco(e) {
    var enfocables = visor.querySelectorAll('button:not([hidden])');
    var primero = enfocables[0];
    var ultimo = enfocables[enfocables.length - 1];
    if (e.shiftKey && document.activeElement === primero) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primero.focus();
    }
  }

  function urlGrande(enlace) {
    var href = enlace.getAttribute('href') || '';
    if (href.charAt(0) === '#') {
      var caja = document.getElementById(decodeURIComponent(href.slice(1)));
      var img = caja && caja.querySelector('img');
      if (img) return img.getAttribute('src');
    } else if (/\.(png|jpe?g|gif|webp|avif)(\?.*)?$/i.test(href)) {
      return href;
    }
    var mini = enlace.querySelector('img');
    return mini ? mini.getAttribute('src').replace('/thumbs/', '/') : null;
  }

  function leerGaleria(galeria) {
    var lista = [];
    galeria.querySelectorAll('a').forEach(function (a) {
      var mini = a.querySelector('img');
      var src = urlGrande(a);
      if (!mini || !src) return;
      lista.push({ enlace: a, src: src, mini: mini.getAttribute('src'), alt: mini.getAttribute('alt') || '' });
    });
    return lista;
  }

  function precargar(i) {
    if (i < 0 || i >= items.length) return;
    var img = new Image();
    img.src = items[i].src;
  }

  function mostrar(i) {
    if (i < 0 || i >= items.length) return;
    actual = i;
    var item = items[i];
    visor.classList.add('cargando');
    imagen.onload = imagen.onerror = function () {
      visor.classList.remove('cargando');
    };
    imagen.src = item.src;
    imagen.alt = item.alt;
    pie.textContent = item.alt;
    pie.hidden = !item.alt;
    contador.textContent = (i + 1) + ' / ' + items.length;
    btnAnterior.hidden = i === 0;
    btnSiguiente.hidden = i === items.length - 1;

    var minis = tira.children;
    for (var k = 0; k < minis.length; k++) {
      var activa = k === i;
      minis[k].classList.toggle('activa', activa);
      if (activa) minis[k].setAttribute('aria-current', 'true');
      else minis[k].removeAttribute('aria-current');
    }
    var sel = minis[i];
    if (sel) {
      tira.scrollTo({
        left: sel.offsetLeft - (tira.clientWidth - sel.offsetWidth) / 2,
        behavior: 'smooth'
      });
    }

    precargar(i + 1);
    precargar(i - 1);
  }

  function anterior() { mostrar(actual - 1); }
  function siguiente() { mostrar(actual + 1); }

  function abrir(galeria, indice, empujarHistorial) {
    items = leerGaleria(galeria);
    if (!items.length) return;
    if (!visor) construir();

    tira.innerHTML = '';
    items.forEach(function (item, k) {
      var b = crear('button', 'visor-mini', tira);
      b.type = 'button';
      b.setAttribute('aria-label', item.alt || String(k + 1));
      var m = crear('img', null, b);
      m.src = item.mini;
      m.alt = '';
      m.loading = 'lazy';
      b.addEventListener('click', function () { mostrar(k); });
    });
    tira.hidden = items.length < 2;
    visor.classList.toggle('unica', items.length < 2);

    foco = items[indice] ? items[indice].enlace : null;
    visor.hidden = false;
    abierto = true;
    document.documentElement.classList.add('visor-abierto');

    if (empujarHistorial) {
      history.pushState({ visor: true }, '');
      conHistorial = true;
    }

    mostrar(indice);
    visor.querySelector('.visor-cerrar').focus();
  }

  function cerrar() {
    if (!abierto) return;
    abierto = false;
    visor.hidden = true;
    imagen.removeAttribute('src');
    document.documentElement.classList.remove('visor-abierto');
    if (conHistorial) {
      conHistorial = false;
      history.back();
    }
    var destino = items[actual] ? items[actual].enlace : foco;
    if (destino) destino.focus({ preventScroll: true });
    if (destino && destino.scrollIntoView) destino.scrollIntoView({ block: 'nearest' });
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var enlace = e.target.closest && e.target.closest('.galeria a');
    if (!enlace) return;
    var galeria = enlace.closest('.galeria');
    var enlaces = Array.prototype.filter.call(galeria.querySelectorAll('a'), function (a) {
      return a.querySelector('img');
    });
    var indice = enlaces.indexOf(enlace);
    if (indice < 0) return;
    e.preventDefault();
    abrir(galeria, indice, true);
  });

  function abrirDesdeHash() {
    var h = location.hash;
    if (abierto || h.length < 2) return;
    var galerias = document.querySelectorAll('.galeria');
    for (var g = 0; g < galerias.length; g++) {
      var enlaces = Array.prototype.filter.call(galerias[g].querySelectorAll('a'), function (a) {
        return a.querySelector('img');
      });
      for (var k = 0; k < enlaces.length; k++) {
        if (enlaces[k].getAttribute('href') === h) {
          history.replaceState(null, '', location.pathname + location.search);
          abrir(galerias[g], k, false);
          return;
        }
      }
    }
  }

  window.addEventListener('hashchange', abrirDesdeHash);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', abrirDesdeHash);
  } else {
    abrirDesdeHash();
  }
})();
