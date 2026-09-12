---
layout: default
lang: "es"
ref: fo2plus
permalink: /fo2plus/
banner_title: "FlatOut 2 - fo2plus"
banner_tagline: "Mod para FlatOut 2 (GOG): multijugador LAN con pilotos IA, pantalla dividida, mando/gamepad funcional, torneos, clima de invierno y de Navidad, mejor IA y otras mejoras."
title: "FlatOut 2 - Mod fo2plus (LAN con IA, invierno y Navidad)"
description: "fo2plus, mod para FlatOut 2 (GOG v1.2): pilotos IA en multijugador LAN, torneos con copas y carreras al azar, invierno y Navidad en 46 etapas, pantalla dividida, mando/gamepad funcional, conducción y IA mejorada y otras mejoras."
image: /capturas/fo2plus/FO2PLUS.jpg
---

<p align="center">
    <img src="/capturas/fo2plus/FO2PLUS.jpg" style="width: 75%;  max-width: 768px;" alt="FlatOut 2 - fo2plus">
    <br>
    <b>FlatOut 2 - fo2plus</b>
</p>


**fo2plus** es un **mod** para *FlatOut 2* (solo edición GOG, `setup_flatout_2_1.0_(26697).exe` v1.2). Añade **pilotos IA al multijugador LAN**, **torneos** con las copas de la carrera profesional, un **clima de invierno** y otro **de Navidad** en 46 etapas, **pantalla dividida**, **mando en los menús**, una **IA más difícil** y **otras mejoras**. Funciona en Windows y en **Linux/Wine**.


Versión actual: **v0.2.2**.

---

## Descargas

[Descargar fo2plus en ModDB](https://www.moddb.com/mods/fo2plus)

---

## Tabla de Contenidos

1. [Instalación](#1-instalación)
1. [Multijugador LAN con IA](#2-multijugador-lan-con-ia)
1. [Torneos](#3-torneos)
1. [Invierno y Navidad](#4-invierno-y-navidad)
1. [Pantalla dividida y mando](#5-pantalla-dividida-y-mando)
1. [Conducción y coches](#6-conducción-y-coches)
1. [IA de los rivales](#7-ia-de-los-rivales)
1. [Gráficos y rendimiento](#8-gráficos-y-rendimiento)
1. [Opciones de `fo2plus.ini`](#9-opciones-de-fo2plusini)
1. [Puertos y cortafuegos (LAN)](#10-puertos-y-cortafuegos-lan)
1. [Desinstalar y reportar fallos](#11-desinstalar-y-reportar-fallos)
1. [Créditos](#12-créditos)

---

## 1. Instalación

Solo funciona con el **FlatOut 2 de GOG** (`setup_flatout_2_1.0_(26697).exe` v1.2).

1. Haz una copia de seguridad de estos archivos de la carpeta del juego:
   - `FlatOut2.exe`
   - `patch`
1. Copia **todos** los archivos del zip en la carpeta del juego (la que contiene `FlatOut2.exe`) y sobrescribe cuando lo pida.

| Archivo | Descripción |
|---|---|
| `FlatOut2.exe` | Ejecutable original + carga de `fo2plus.dll` |
| `fo2plus.dll` | Parches del mod |
| `fo2plus.bfs` | Scripts y texturas modificados |
| `patch` | Lista de archivos del juego, con `fo2plus.bfs` al final |
| `FlatOut2.db` | Base de datos de coches y ajustes modificada |
| `fo2plus.ini` | Opciones del mod |
| `gamepad.ini` / `padconfig.exe` | Mapeo del mando en los menús y su asistente |
| `scenarios/fo2plus_winter.bfs` | Etapas de invierno |
| `fo2plus_xmas.bfs` (aparte, opcional) | Clima de Navidad: se copia en `scenarios/` |

## 2. Multijugador LAN con IA

Con fo2plus:

- **Pilotos IA en LAN**: el anfitrión añade y quita pilotos IA en el lobby, y la IA corre, suma puntos en el torneo y sale en la clasificación de todos los jugadores.
- **Empezar solo**: el anfitrión puede empezar una partida LAN sin nadie más, solo contra la IA.
- **IA también en las acrobacias** (*stunt*): se simula igual en cada máquina, con las mismas puntuaciones en todas.

Todos los jugadores necesitan **exactamente la misma versión** del mod: si `fo2plus.bfs` no coincide, el anfitrión ignora la conexión.

<span id="galeria-multi"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-lan-ai-1"><img src="/capturas/fo2plus/thumbs/lan-ai-1.jpg" alt="Lobby LAN con pilotos IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-2"><img src="/capturas/fo2plus/thumbs/lan-ai-2.jpg" alt="Carrera LAN contra la IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-3"><img src="/capturas/fo2plus/thumbs/lan-ai-3.jpg" alt="Carrera LAN contra la IA (2)" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-4"><img src="/capturas/fo2plus/thumbs/lan-ai-4.jpg" alt="Resultados de la carrera con IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-5"><img src="/capturas/fo2plus/thumbs/lan-ai-5.jpg" alt="Espectador siguiendo a un piloto IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-6"><img src="/capturas/fo2plus/thumbs/lan-ai-6.jpg" alt="Resultados finales" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-7"><img src="/capturas/fo2plus/thumbs/lan-ai-7.jpg" alt="Clasificación de la sesión con IA" loading="lazy"></a>
  <a href="#img-fo2-lan-options-1"><img src="/capturas/fo2plus/thumbs/lan-options-1.jpg" alt="Opciones de la partida LAN" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-lan-ai-1"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-1.jpg" alt="Lobby LAN con pilotos IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-2"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-2.jpg" alt="Carrera LAN contra la IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-3"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-3.jpg" alt="Carrera LAN contra la IA (2)" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-4"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-4.jpg" alt="Resultados de la carrera con IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-5"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-5.jpg" alt="Espectador siguiendo a un piloto IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-6"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-6.jpg" alt="Resultados finales" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-7"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-7.jpg" alt="Clasificación de la sesión con IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-options-1"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-options-1.jpg" alt="Opciones de la partida LAN" loading="lazy"></div>

## 3. Torneos

- **Copas de la carrera profesional como presets** de torneo multijugador.
- **«Rellenar con carreras al azar»** llena hasta 12 pruebas con carreras y especiales, sin repetir pista, con clima al azar y de 4 a 6 vueltas.
- **Fin de torneo**: clasificación final con los vencedores.
- **Selector de clima** en el lobby: Normal, Invierno, Navidad o Aleatorio para cada prueba o para todo el torneo.

<span id="galeria-torneo"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-tournament"><img src="/capturas/fo2plus/thumbs/tournament.jpg" alt="Crear torneo LAN" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset"><img src="/capturas/fo2plus/thumbs/tournament-preset.jpg" alt="Copa «Street Finals» como preset" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-2"><img src="/capturas/fo2plus/thumbs/tournament-preset-2.jpg" alt="Preset de acrobacias" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-3"><img src="/capturas/fo2plus/thumbs/tournament-preset-3.jpg" alt="Preset de pruebas especiales" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-4"><img src="/capturas/fo2plus/thumbs/tournament-preset-4.jpg" alt="Editar la cola de pruebas" loading="lazy"></a>
  <a href="#img-fo2-tournament-5"><img src="/capturas/fo2plus/thumbs/tournament-5.jpg" alt="Cola de pruebas del torneo" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-tournament"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament.jpg" alt="Crear torneo LAN" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset.jpg" alt="Copa «Street Finals» como preset" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-2"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-2.jpg" alt="Preset de acrobacias" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-3"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-3.jpg" alt="Preset de pruebas especiales" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-4"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-4.jpg" alt="Editar la cola de pruebas" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-5"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-5.jpg" alt="Cola de pruebas del torneo" loading="lazy"></div>

## 4. Invierno y Navidad

### Invierno

- **46 etapas de invierno**

<span id="galeria-invierno"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-invierno-1"><img src="/capturas/fo2plus/thumbs/invierno-1.jpg" alt="Salida en el bosque nevado" loading="lazy"></a>
  <a href="#img-fo2-invierno-2"><img src="/capturas/fo2plus/thumbs/invierno-2.jpg" alt="Carretera de montaña nevada" loading="lazy"></a>
  <a href="#img-fo2-invierno-3"><img src="/capturas/fo2plus/thumbs/invierno-3.jpg" alt="Salida en el campo nevado" loading="lazy"></a>
  <a href="#img-fo2-invierno-4"><img src="/capturas/fo2plus/thumbs/invierno-4.jpg" alt="Granja nevada" loading="lazy"></a>
  <a href="#img-fo2-invierno-5"><img src="/capturas/fo2plus/thumbs/invierno-5.jpg" alt="Barreras de madera en la nieve" loading="lazy"></a>
  <a href="#img-fo2-invierno-6"><img src="/capturas/fo2plus/thumbs/invierno-6.jpg" alt="Pueblo nevado" loading="lazy"></a>
  <a href="#img-fo2-invierno-7"><img src="/capturas/fo2plus/thumbs/invierno-7.jpg" alt="Pueblo del desierto con nieve" loading="lazy"></a>
  <a href="#img-fo2-invierno-8"><img src="/capturas/fo2plus/thumbs/invierno-8.jpg" alt="Calles nevadas de la ciudad" loading="lazy"></a>
  <a href="#img-fo2-invierno-9"><img src="/capturas/fo2plus/thumbs/invierno-9.jpg" alt="Ciudad con nieve que cae" loading="lazy"></a>
  <a href="#img-fo2-invierno-10"><img src="/capturas/fo2plus/thumbs/invierno-10.jpg" alt="Paso elevado nevado" loading="lazy"></a>
  <a href="#img-fo2-invierno-11"><img src="/capturas/fo2plus/thumbs/invierno-11.jpg" alt="Desierto nevado con rivales" loading="lazy"></a>
  <a href="#img-fo2-invierno-12"><img src="/capturas/fo2plus/thumbs/invierno-12.jpg" alt="Carretera del desierto nevada" loading="lazy"></a>
  <a href="#img-fo2-invierno-13"><img src="/capturas/fo2plus/thumbs/invierno-13.jpg" alt="Circuito nevado" loading="lazy"></a>
  <a href="#img-fo2-invierno-14"><img src="/capturas/fo2plus/thumbs/invierno-14.jpg" alt="Choque con nitro en la nieve" loading="lazy"></a>
  <a href="#img-fo2-invierno-15"><img src="/capturas/fo2plus/thumbs/invierno-15.jpg" alt="Derbi en un estadio nevado" loading="lazy"></a>
  <a href="#img-fo2-invierno-16"><img src="/capturas/fo2plus/thumbs/invierno-16.jpg" alt="Derbi nevado: choque" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-invierno-1"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-1.jpg" alt="Salida en el bosque nevado" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-2"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-2.jpg" alt="Carretera de montaña nevada" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-3"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-3.jpg" alt="Salida en el campo nevado" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-4"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-4.jpg" alt="Granja nevada" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-5"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-5.jpg" alt="Barreras de madera en la nieve" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-6"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-6.jpg" alt="Pueblo nevado" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-7"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-7.jpg" alt="Pueblo del desierto con nieve" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-8"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-8.jpg" alt="Calles nevadas de la ciudad" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-9"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-9.jpg" alt="Ciudad con nieve que cae" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-10"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-10.jpg" alt="Paso elevado nevado" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-11"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-11.jpg" alt="Desierto nevado con rivales" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-12"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-12.jpg" alt="Carretera del desierto nevada" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-13"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-13.jpg" alt="Circuito nevado" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-14"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-14.jpg" alt="Choque con nitro en la nieve" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-15"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-15.jpg" alt="Derbi en un estadio nevado" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-16"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-16.jpg" alt="Derbi nevado: choque" loading="lazy"></div>

### Navidad (opcional)

Se activa copiando `fo2plus_xmas.bfs` en `scenarios/` (necesita el invierno).

- **46 etapas navideñas**
- **Sonidos de Navidad**
- **Música de Navidad**

<span id="galeria-navidad"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-navidad-1"><img src="/capturas/fo2plus/thumbs/navidad-1.jpg" alt="Salida de noche con luces en la recta" loading="lazy"></a>
  <a href="#img-fo2-navidad-2"><img src="/capturas/fo2plus/thumbs/navidad-2.jpg" alt="Circuito nevado de noche" loading="lazy"></a>
  <a href="#img-fo2-navidad-3"><img src="/capturas/fo2plus/thumbs/navidad-3.jpg" alt="Salida en el bosque nevado" loading="lazy"></a>
  <a href="#img-fo2-navidad-4"><img src="/capturas/fo2plus/thumbs/navidad-4.jpg" alt="Luces navideñas junto a la pista" loading="lazy"></a>
  <a href="#img-fo2-navidad-5"><img src="/capturas/fo2plus/thumbs/navidad-5.jpg" alt="Chevrones luminosos en la curva" loading="lazy"></a>
  <a href="#img-fo2-navidad-6"><img src="/capturas/fo2plus/thumbs/navidad-6.jpg" alt="Bosque nevado de noche" loading="lazy"></a>
  <a href="#img-fo2-navidad-7"><img src="/capturas/fo2plus/thumbs/navidad-7.jpg" alt="Carretera de montaña nevada" loading="lazy"></a>
  <a href="#img-fo2-navidad-8"><img src="/capturas/fo2plus/thumbs/navidad-8.jpg" alt="Cartel «Happy New Year»" loading="lazy"></a>
  <a href="#img-fo2-navidad-9"><img src="/capturas/fo2plus/thumbs/navidad-9.jpg" alt="Rivales en el bosque de noche" loading="lazy"></a>
  <a href="#img-fo2-navidad-10"><img src="/capturas/fo2plus/thumbs/navidad-10.jpg" alt="Choque en el bosque nevado" loading="lazy"></a>
  <a href="#img-fo2-navidad-11"><img src="/capturas/fo2plus/thumbs/navidad-11.jpg" alt="Carteles navideños en el bosque" loading="lazy"></a>
  <a href="#img-fo2-navidad-12"><img src="/capturas/fo2plus/thumbs/navidad-12.jpg" alt="Circuito oval de noche" loading="lazy"></a>
  <a href="#img-fo2-navidad-13"><img src="/capturas/fo2plus/thumbs/navidad-13.jpg" alt="Guirnaldas de luces en los tejados" loading="lazy"></a>
  <a href="#img-fo2-navidad-14"><img src="/capturas/fo2plus/thumbs/navidad-14.jpg" alt="Estadio con carteles navideños" loading="lazy"></a>
  <a href="#img-fo2-navidad-15"><img src="/capturas/fo2plus/thumbs/navidad-15.jpg" alt="Estadio nevado con guirnaldas" loading="lazy"></a>
  <a href="#img-fo2-navidad-16"><img src="/capturas/fo2plus/thumbs/navidad-16.jpg" alt="Derbi nocturno en la nieve" loading="lazy"></a>
  <a href="#img-fo2-navidad-17"><img src="/capturas/fo2plus/thumbs/navidad-17.jpg" alt="Derbi nocturno: choque" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-navidad-1"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-1.jpg" alt="Salida de noche con luces en la recta" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-2"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-2.jpg" alt="Circuito nevado de noche" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-3"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-3.jpg" alt="Salida en el bosque nevado" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-4"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-4.jpg" alt="Luces navideñas junto a la pista" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-5"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-5.jpg" alt="Chevrones luminosos en la curva" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-6"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-6.jpg" alt="Bosque nevado de noche" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-7"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-7.jpg" alt="Carretera de montaña nevada" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-8"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-8.jpg" alt="Cartel «Happy New Year»" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-9"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-9.jpg" alt="Rivales en el bosque de noche" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-10"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-10.jpg" alt="Choque en el bosque nevado" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-11"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-11.jpg" alt="Carteles navideños en el bosque" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-12"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-12.jpg" alt="Circuito oval de noche" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-13"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-13.jpg" alt="Guirnaldas de luces en los tejados" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-14"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-14.jpg" alt="Estadio con carteles navideños" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-15"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-15.jpg" alt="Estadio nevado con guirnaldas" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-16"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-16.jpg" alt="Derbi nocturno en la nieve" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-17"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-17.jpg" alt="Derbi nocturno: choque" loading="lazy"></div>

## 5. Pantalla dividida y mando

- **Pantalla dividida**

<span id="galeria-split"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-sp-1"><img src="/capturas/fo2plus/thumbs/sp-1.jpg" alt="Menú de pantalla dividida: jugadores y coches" loading="lazy"></a>
  <a href="#img-fo2-sp-2"><img src="/capturas/fo2plus/thumbs/sp-2.jpg" alt="Elegir mando: teclado" loading="lazy"></a>
  <a href="#img-fo2-sp-3"><img src="/capturas/fo2plus/thumbs/sp-3.jpg" alt="Elegir mando: gamepad" loading="lazy"></a>
  <a href="#img-fo2-sp-4"><img src="/capturas/fo2plus/thumbs/sp-4.jpg" alt="Menú de pausa en pantalla dividida" loading="lazy"></a>
  <a href="#img-fo2-sp-5"><img src="/capturas/fo2plus/thumbs/sp-5.jpg" alt="Carrera en pantalla dividida" loading="lazy"></a>
  <a href="#img-fo2-sp-6"><img src="/capturas/fo2plus/thumbs/sp-6.jpg" alt="Carrera en pantalla dividida (2)" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-sp-1"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-1.jpg" alt="Menú de pantalla dividida: jugadores y coches" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-2"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-2.jpg" alt="Elegir mando: teclado" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-3"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-3.jpg" alt="Elegir mando: gamepad" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-4"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-4.jpg" alt="Menú de pausa en pantalla dividida" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-5"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-5.jpg" alt="Carrera en pantalla dividida" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-6"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-6.jpg" alt="Carrera en pantalla dividida (2)" loading="lazy"></div>

### Configurar el mando (`padconfig.exe`)

El mando en los menús viene desactivado (`remap = 0`) y el mapeo por defecto es el de un mando de Xbox. Si tus botones no coinciden:

1. Ejecuta `padconfig.exe` desde la carpeta del juego (junto a `FlatOut2.exe`).
1. Pulsa **Start** y, cuando lo pida, pulsa cada control del mando. **Skip** deja uno sin asignar; **Redo selected** (o doble clic) lo repite y **Clear selected** lo borra.
1. Comprueba el resultado en vivo en **Mapped:**.
1. Pulsa **Save**: el mapeo se guarda en `gamepad.ini` para todos los mandos o solo para el joystick 1 o 2. Con la casilla marcada, activa también `remap = 1` en `fo2plus.ini`.
1. Reinicia el juego.
1. En el juego, ve a **Opciones > Controles** y cambia **Teclado** por **Gamepad**. Si quieres, cambia ahí también los controles del gamepad.

## 6. Conducción y coches

- Mejorada conducción de los vehículos Autobús escolar, Camión, Ventura, Chili Pepper, Speedshifter, Terrator, Speedevil y Bullet GT y Road King

## 7. IA de los rivales

- **IA difícil** en todas las carreras

## 8. Gráficos y rendimiento

- **Sin el tinte sepia** del filtro de color.
- **Mayor distancia de dibujado**
- Aumentada memoria asignada a LUA

## 9. Opciones de `fo2plus.ini`

| Sección | Opción | Por defecto | Qué hace |
|---|---|---|---|
| `[gamepad]` | `remap` | 0 | Mando en los menús según `gamepad.ini` |
| `[video]` | `frame_pacing` | 0 | Reparte los pasos de física por igual entre fotogramas |
| `[video]` | `vsync` | 1 | Sincronización vertical |
| `[video]` | `grass_dist` | 150 | Distancia de la hierba, % del original (50–1000) |
| `[video]` | `tree_dist` | 150 | Distancia del modelo 3D de los árboles, % (50–1000) |
| `[video]` | `dyn_lod` | 200 | Distancia del modelo detallado de los props, % (50–1000) |
| `[video]` | `snowfall` | 100 | Nieve que cae, % (0–200; 0 = sin nieve) |
| `[video]` | `fog` | 1 | Niebla de invierno: 0 no, 1 Direct3D, 2 por capas |
| `[video]` | `xmas_lights` | 100 | Brillo de las luces de Navidad, % (0–200) |
| `[sound]` | `xmas_music` | 0 | Música de Navidad (se activa sola con el clima de Navidad) |
| `[debug]` | `crash_log` | 0 | Escribe `fo2plus_crash.log` si el juego falla |

## 10. Puertos y cortafuegos (LAN)

El juego usa los puertos UDP **23756** (partida) y **23757** (búsqueda LAN). La respuesta del anfitrión llega por broadcast, así que hay que abrir los puertos en **todas** las máquinas:

- **Windows:** permite `FlatOut2.exe` en el Firewall de Windows Defender para la red **Privada**.
- **Linux (ufw):** `sudo ufw allow from 192.168.1.0/24 to any port 23756:23767 proto udp` (cambia `192.168.1.0/24` por tu red local).

Para dos copias del juego en una máquina, da otros puertos a la segunda en `Savegame/options.cfg` (por ejemplo `Port=23766`, `BroadcastPort=23767`). Si la partida no aparece en la lista, únete por IP con `-lan -join=IP_DEL_ANFITRION:23756`.

## 11. Desinstalar y reportar fallos

**Desinstalar:** restaura `FlatOut2.exe` y `patch` de la copia de seguridad y borra `fo2plus.dll`, `fo2plus.bfs`, `FlatOut2.db` y `padconfig.exe`.

**Fallos:** pon `crash_log = 1` en `fo2plus.ini` (sección `[debug]`). El juego escribe lo ocurrido en `fo2plus_crash.log`; si se queda colgado, pulsa **Ctrl+F12** antes de cerrarlo.

## 12. Créditos

*FlatOut 2* es de Bugbear Entertainment / Empire Interactive. La música de Navidad, ajustada de volumen y convertida a OGG (`LICENSE-xmas-music.txt` lista cada pista con su autor y licencia):

- Música de Kevin MacLeod ([incompetech.com](https://incompetech.com)), licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Sonidos de [Free Sounds Library](https://www.freesoundslibrary.com), licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) y, en dos pistas, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
- Grabaciones de la United States Air Force Band y otros archivos de [Wikimedia Commons](https://commons.wikimedia.org), dominio público o CC0.
- Música de [Pixabay](https://pixabay.com) (Pixabay Content License).
