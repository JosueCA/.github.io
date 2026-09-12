---
layout: default
lang: "en"
ref: fo2plus
permalink: /en/fo2plus/
banner_title: "FlatOut 2 - fo2plus"
banner_tagline: "Mod for FlatOut 2 (GOG): LAN multiplayer with AI drivers, split screen, working controller/gamepad, tournaments, winter and Christmas weather, better AI and other improvements."
title: "FlatOut 2 - fo2plus mod (LAN with AI, winter and Christmas)"
description: "fo2plus, a mod for FlatOut 2 (GOG v1.2): AI drivers in LAN multiplayer, tournaments with cups and random races, winter and Christmas on 46 stages, split screen, working controller/gamepad, improved handling and AI, and other improvements."
image: /capturas/fo2plus/FO2PLUS.jpg
---

<p align="center">
    <img src="/capturas/fo2plus/FO2PLUS.jpg" style="width: 75%;  max-width: 768px;" alt="FlatOut 2 - fo2plus">
    <br>
    <b>FlatOut 2 - fo2plus</b>
</p>

**fo2plus** is a **mod** for *FlatOut 2* (GOG edition only, `setup_flatout_2_1.0_(26697).exe` v1.2). It adds **AI drivers to LAN multiplayer**, **tournaments** with the career cups, a **winter weather** and a **Christmas weather** on 46 stages, **split screen**, **gamepad in the menus**, a **harder AI** and **other improvements**. It runs on Windows and on **Linux/Wine**.

Current version: **v0.2.2**.

---

## Downloads

[Download fo2plus on ModDB](https://www.moddb.com/mods/fo2plus)

---

## Table of Contents

1. [Installation](#1-installation)
1. [LAN multiplayer with AI](#2-lan-multiplayer-with-ai)
1. [Tournaments](#3-tournaments)
1. [Winter and Christmas](#4-winter-and-christmas)
1. [Split screen and gamepad](#5-split-screen-and-gamepad)
1. [Handling and cars](#6-handling-and-cars)
1. [Opponent AI](#7-opponent-ai)
1. [Graphics and performance](#8-graphics-and-performance)
1. [`fo2plus.ini` options](#9-fo2plusini-options)
1. [Ports and firewall (LAN)](#10-ports-and-firewall-lan)
1. [Uninstall and bug reports](#11-uninstall-and-bug-reports)
1. [Credits](#12-credits)

---

## 1. Installation

It only works with the **GOG FlatOut 2** (`setup_flatout_2_1.0_(26697).exe` v1.2).

1. Back up these files from the game folder:
   - `FlatOut2.exe`
   - `patch`
1. Copy **all** the files from the zip into the game folder (the one that contains `FlatOut2.exe`) and overwrite when asked.

| File | Description |
|---|---|
| `FlatOut2.exe` | Original executable + loading of `fo2plus.dll` |
| `fo2plus.dll` | Mod patches |
| `fo2plus.bfs` | Modified scripts and textures |
| `patch` | Game archive list, with `fo2plus.bfs` last |
| `FlatOut2.db` | Modified car and settings database |
| `fo2plus.ini` | Mod options |
| `gamepad.ini` / `padconfig.exe` | Gamepad mapping for the menus and its setup tool |
| `scenarios/fo2plus_winter.bfs` | Winter stages |
| `fo2plus_xmas.bfs` (separate, optional) | Christmas weather: copy it into `scenarios/` |

## 2. LAN multiplayer with AI

With fo2plus:

- **AI drivers in LAN**: the host adds and removes AI drivers in the lobby, and the AI races, scores tournament points and shows up in every player's standings.
- **Start alone**: the host can start a LAN game with nobody else, only against the AI.
- **AI in stunts too**: simulated the same way on every machine, with the same scores on all of them.

Every player needs **exactly the same version** of the mod: if `fo2plus.bfs` does not match, the host ignores the connection.

<span id="galeria-multi"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-lan-ai-1"><img src="/capturas/fo2plus/thumbs/lan-ai-1.jpg" alt="LAN lobby with AI drivers" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-2"><img src="/capturas/fo2plus/thumbs/lan-ai-2.jpg" alt="LAN race against the AI" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-3"><img src="/capturas/fo2plus/thumbs/lan-ai-3.jpg" alt="LAN race against the AI (2)" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-4"><img src="/capturas/fo2plus/thumbs/lan-ai-4.jpg" alt="Race results with AI" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-5"><img src="/capturas/fo2plus/thumbs/lan-ai-5.jpg" alt="Spectating an AI driver" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-6"><img src="/capturas/fo2plus/thumbs/lan-ai-6.jpg" alt="Final results" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-7"><img src="/capturas/fo2plus/thumbs/lan-ai-7.jpg" alt="Session ranking with AI" loading="lazy"></a>
  <a href="#img-fo2-lan-options-1"><img src="/capturas/fo2plus/thumbs/lan-options-1.jpg" alt="LAN game options" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-lan-ai-1"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-1.jpg" alt="LAN lobby with AI drivers" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-2"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-2.jpg" alt="LAN race against the AI" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-3"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-3.jpg" alt="LAN race against the AI (2)" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-4"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-4.jpg" alt="Race results with AI" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-5"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-5.jpg" alt="Spectating an AI driver" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-6"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-6.jpg" alt="Final results" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-7"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-7.jpg" alt="Session ranking with AI" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-options-1"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-options-1.jpg" alt="LAN game options" loading="lazy"></div>

## 3. Tournaments

- **Career cups as presets** for multiplayer tournaments.
- **"Fill with random races"** fills up to 12 events with races and specials, without repeating a track, with random weather and 4 to 6 laps.
- **End of tournament**: final standings with the winners.
- **Weather selector** in the lobby: Normal, Winter, Christmas or Random for each event or for the whole tournament.

<span id="galeria-torneo"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-tournament"><img src="/capturas/fo2plus/thumbs/tournament.jpg" alt="Create a LAN tournament" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset"><img src="/capturas/fo2plus/thumbs/tournament-preset.jpg" alt="«Street Finals» cup as a preset" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-2"><img src="/capturas/fo2plus/thumbs/tournament-preset-2.jpg" alt="Stunt preset" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-3"><img src="/capturas/fo2plus/thumbs/tournament-preset-3.jpg" alt="Special events preset" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-4"><img src="/capturas/fo2plus/thumbs/tournament-preset-4.jpg" alt="Editing the event queue" loading="lazy"></a>
  <a href="#img-fo2-tournament-5"><img src="/capturas/fo2plus/thumbs/tournament-5.jpg" alt="Tournament event queue" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-tournament"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament.jpg" alt="Create a LAN tournament" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset.jpg" alt="«Street Finals» cup as a preset" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-2"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-2.jpg" alt="Stunt preset" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-3"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-3.jpg" alt="Special events preset" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-4"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-4.jpg" alt="Editing the event queue" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-5"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-5.jpg" alt="Tournament event queue" loading="lazy"></div>

## 4. Winter and Christmas

### Winter

- **46 winter stages**

<span id="galeria-invierno"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-invierno-1"><img src="/capturas/fo2plus/thumbs/invierno-1.jpg" alt="Start in the snowy forest" loading="lazy"></a>
  <a href="#img-fo2-invierno-2"><img src="/capturas/fo2plus/thumbs/invierno-2.jpg" alt="Snowy mountain road" loading="lazy"></a>
  <a href="#img-fo2-invierno-3"><img src="/capturas/fo2plus/thumbs/invierno-3.jpg" alt="Start in the snowy countryside" loading="lazy"></a>
  <a href="#img-fo2-invierno-4"><img src="/capturas/fo2plus/thumbs/invierno-4.jpg" alt="Snowy farm" loading="lazy"></a>
  <a href="#img-fo2-invierno-5"><img src="/capturas/fo2plus/thumbs/invierno-5.jpg" alt="Wooden barriers in the snow" loading="lazy"></a>
  <a href="#img-fo2-invierno-6"><img src="/capturas/fo2plus/thumbs/invierno-6.jpg" alt="Snowy town" loading="lazy"></a>
  <a href="#img-fo2-invierno-7"><img src="/capturas/fo2plus/thumbs/invierno-7.jpg" alt="Desert town with snow" loading="lazy"></a>
  <a href="#img-fo2-invierno-8"><img src="/capturas/fo2plus/thumbs/invierno-8.jpg" alt="Snowy city streets" loading="lazy"></a>
  <a href="#img-fo2-invierno-9"><img src="/capturas/fo2plus/thumbs/invierno-9.jpg" alt="City with falling snow" loading="lazy"></a>
  <a href="#img-fo2-invierno-10"><img src="/capturas/fo2plus/thumbs/invierno-10.jpg" alt="Snowy overpass" loading="lazy"></a>
  <a href="#img-fo2-invierno-11"><img src="/capturas/fo2plus/thumbs/invierno-11.jpg" alt="Snowy desert with rivals" loading="lazy"></a>
  <a href="#img-fo2-invierno-12"><img src="/capturas/fo2plus/thumbs/invierno-12.jpg" alt="Snowy desert road" loading="lazy"></a>
  <a href="#img-fo2-invierno-13"><img src="/capturas/fo2plus/thumbs/invierno-13.jpg" alt="Snowy circuit" loading="lazy"></a>
  <a href="#img-fo2-invierno-14"><img src="/capturas/fo2plus/thumbs/invierno-14.jpg" alt="Nitro crash in the snow" loading="lazy"></a>
  <a href="#img-fo2-invierno-15"><img src="/capturas/fo2plus/thumbs/invierno-15.jpg" alt="Derby in a snowy arena" loading="lazy"></a>
  <a href="#img-fo2-invierno-16"><img src="/capturas/fo2plus/thumbs/invierno-16.jpg" alt="Snowy derby: crash" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-invierno-1"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-1.jpg" alt="Start in the snowy forest" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-2"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-2.jpg" alt="Snowy mountain road" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-3"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-3.jpg" alt="Start in the snowy countryside" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-4"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-4.jpg" alt="Snowy farm" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-5"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-5.jpg" alt="Wooden barriers in the snow" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-6"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-6.jpg" alt="Snowy town" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-7"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-7.jpg" alt="Desert town with snow" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-8"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-8.jpg" alt="Snowy city streets" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-9"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-9.jpg" alt="City with falling snow" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-10"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-10.jpg" alt="Snowy overpass" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-11"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-11.jpg" alt="Snowy desert with rivals" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-12"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-12.jpg" alt="Snowy desert road" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-13"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-13.jpg" alt="Snowy circuit" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-14"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-14.jpg" alt="Nitro crash in the snow" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-15"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-15.jpg" alt="Derby in a snowy arena" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-16"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-16.jpg" alt="Snowy derby: crash" loading="lazy"></div>

### Christmas (optional)

Turn it on by copying `fo2plus_xmas.bfs` into `scenarios/` (it needs the winter files).

- **46 Christmas stages**
- **Christmas sounds**
- **Christmas music**

<span id="galeria-navidad"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-navidad-1"><img src="/capturas/fo2plus/thumbs/navidad-1.jpg" alt="Night start with lights along the straight" loading="lazy"></a>
  <a href="#img-fo2-navidad-2"><img src="/capturas/fo2plus/thumbs/navidad-2.jpg" alt="Snowy circuit at night" loading="lazy"></a>
  <a href="#img-fo2-navidad-3"><img src="/capturas/fo2plus/thumbs/navidad-3.jpg" alt="Start in the snowy forest" loading="lazy"></a>
  <a href="#img-fo2-navidad-4"><img src="/capturas/fo2plus/thumbs/navidad-4.jpg" alt="Christmas lights by the track" loading="lazy"></a>
  <a href="#img-fo2-navidad-5"><img src="/capturas/fo2plus/thumbs/navidad-5.jpg" alt="Lit chevrons on a corner" loading="lazy"></a>
  <a href="#img-fo2-navidad-6"><img src="/capturas/fo2plus/thumbs/navidad-6.jpg" alt="Snowy forest at night" loading="lazy"></a>
  <a href="#img-fo2-navidad-7"><img src="/capturas/fo2plus/thumbs/navidad-7.jpg" alt="Snowy mountain road" loading="lazy"></a>
  <a href="#img-fo2-navidad-8"><img src="/capturas/fo2plus/thumbs/navidad-8.jpg" alt="«Happy New Year» sign" loading="lazy"></a>
  <a href="#img-fo2-navidad-9"><img src="/capturas/fo2plus/thumbs/navidad-9.jpg" alt="Rivals in the forest at night" loading="lazy"></a>
  <a href="#img-fo2-navidad-10"><img src="/capturas/fo2plus/thumbs/navidad-10.jpg" alt="Crash in the snowy forest" loading="lazy"></a>
  <a href="#img-fo2-navidad-11"><img src="/capturas/fo2plus/thumbs/navidad-11.jpg" alt="Christmas signs in the forest" loading="lazy"></a>
  <a href="#img-fo2-navidad-12"><img src="/capturas/fo2plus/thumbs/navidad-12.jpg" alt="Oval circuit at night" loading="lazy"></a>
  <a href="#img-fo2-navidad-13"><img src="/capturas/fo2plus/thumbs/navidad-13.jpg" alt="Light garlands on the roofs" loading="lazy"></a>
  <a href="#img-fo2-navidad-14"><img src="/capturas/fo2plus/thumbs/navidad-14.jpg" alt="Arena with Christmas signs" loading="lazy"></a>
  <a href="#img-fo2-navidad-15"><img src="/capturas/fo2plus/thumbs/navidad-15.jpg" alt="Snowy arena with garlands" loading="lazy"></a>
  <a href="#img-fo2-navidad-16"><img src="/capturas/fo2plus/thumbs/navidad-16.jpg" alt="Night derby in the snow" loading="lazy"></a>
  <a href="#img-fo2-navidad-17"><img src="/capturas/fo2plus/thumbs/navidad-17.jpg" alt="Night derby: crash" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-navidad-1"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-1.jpg" alt="Night start with lights along the straight" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-2"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-2.jpg" alt="Snowy circuit at night" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-3"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-3.jpg" alt="Start in the snowy forest" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-4"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-4.jpg" alt="Christmas lights by the track" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-5"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-5.jpg" alt="Lit chevrons on a corner" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-6"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-6.jpg" alt="Snowy forest at night" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-7"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-7.jpg" alt="Snowy mountain road" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-8"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-8.jpg" alt="«Happy New Year» sign" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-9"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-9.jpg" alt="Rivals in the forest at night" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-10"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-10.jpg" alt="Crash in the snowy forest" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-11"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-11.jpg" alt="Christmas signs in the forest" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-12"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-12.jpg" alt="Oval circuit at night" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-13"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-13.jpg" alt="Light garlands on the roofs" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-14"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-14.jpg" alt="Arena with Christmas signs" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-15"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-15.jpg" alt="Snowy arena with garlands" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-16"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-16.jpg" alt="Night derby in the snow" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-17"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-17.jpg" alt="Night derby: crash" loading="lazy"></div>

## 5. Split screen and gamepad

- **Split screen**

<span id="galeria-split"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-sp-1"><img src="/capturas/fo2plus/thumbs/sp-1.jpg" alt="Split screen menu: players and cars" loading="lazy"></a>
  <a href="#img-fo2-sp-2"><img src="/capturas/fo2plus/thumbs/sp-2.jpg" alt="Choosing the controller: keyboard" loading="lazy"></a>
  <a href="#img-fo2-sp-3"><img src="/capturas/fo2plus/thumbs/sp-3.jpg" alt="Choosing the controller: gamepad" loading="lazy"></a>
  <a href="#img-fo2-sp-4"><img src="/capturas/fo2plus/thumbs/sp-4.jpg" alt="Pause menu in split screen" loading="lazy"></a>
  <a href="#img-fo2-sp-5"><img src="/capturas/fo2plus/thumbs/sp-5.jpg" alt="Split screen race" loading="lazy"></a>
  <a href="#img-fo2-sp-6"><img src="/capturas/fo2plus/thumbs/sp-6.jpg" alt="Split screen race (2)" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-sp-1"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-1.jpg" alt="Split screen menu: players and cars" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-2"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-2.jpg" alt="Choosing the controller: keyboard" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-3"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-3.jpg" alt="Choosing the controller: gamepad" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-4"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-4.jpg" alt="Pause menu in split screen" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-5"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-5.jpg" alt="Split screen race" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-6"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-6.jpg" alt="Split screen race (2)" loading="lazy"></div>

### Setting up the gamepad (`padconfig.exe`)

The gamepad in the menus is off by default (`remap = 0`) and the default mapping fits an Xbox controller. If your buttons come out wrong:

1. Run `padconfig.exe` from the game folder (next to `FlatOut2.exe`).
1. Click **Start** and press each control when asked. **Skip** leaves one unassigned; **Redo selected** (or a double click) repeats it and **Clear selected** removes it.
1. Check the result live under **Mapped:**.
1. Click **Save**: the mapping is written to `gamepad.ini` for every gamepad or only for joystick 1 or 2. With the checkbox ticked, it also sets `remap = 1` in `fo2plus.ini`.
1. Restart the game.
1. In the game, go to **Options > Controls** and change **Keyboard** to **Gamepad**. If you like, you can also change the gamepad controls there.

## 6. Handling and cars

- Improved handling of the School Bus, Truck, Ventura, Chili Pepper, Speedshifter, Terrator, Speedevil, Bullet GT and Road King

## 7. Opponent AI

- **Hard AI** in every race

## 8. Graphics and performance

- **No sepia tint** in the colour filter.
- **Longer draw distance**
- More memory allocated to Lua

## 9. `fo2plus.ini` options

| Section | Option | Default | What it does |
|---|---|---|---|
| `[gamepad]` | `remap` | 0 | Gamepad in the menus as set in `gamepad.ini` |
| `[video]` | `frame_pacing` | 0 | Spreads physics steps evenly over frames |
| `[video]` | `vsync` | 1 | Vertical sync |
| `[video]` | `grass_dist` | 150 | Grass distance, % of the original (50–1000) |
| `[video]` | `tree_dist` | 150 | Distance of the full 3D tree model, % (50–1000) |
| `[video]` | `dyn_lod` | 200 | Distance of the detailed prop model, % (50–1000) |
| `[video]` | `snowfall` | 100 | Falling snow, % (0–200; 0 = off) |
| `[video]` | `fog` | 1 | Winter fog: 0 off, 1 Direct3D, 2 layered |
| `[video]` | `xmas_lights` | 100 | Christmas light brightness, % (0–200) |
| `[sound]` | `xmas_music` | 0 | Christmas music (turns on by itself with the Christmas weather) |
| `[debug]` | `crash_log` | 0 | Writes `fo2plus_crash.log` if the game crashes |

## 10. Ports and firewall (LAN)

The game uses UDP ports **23756** (game) and **23757** (LAN search). The host's reply is a broadcast, so the ports must be open on **every** machine:

- **Windows:** allow `FlatOut2.exe` in Windows Defender Firewall for the **Private** network.
- **Linux (ufw):** `sudo ufw allow from 192.168.1.0/24 to any port 23756:23767 proto udp` (change `192.168.1.0/24` to your local network).

To run two copies of the game on one machine, give the second one other ports in `Savegame/options.cfg` (for example `Port=23766`, `BroadcastPort=23767`). If the game does not show up in the list, join by IP with `-lan -join=HOST_IP:23756`.

## 11. Uninstall and bug reports

**Uninstall:** restore `FlatOut2.exe` and `patch` from your backup and delete `fo2plus.dll`, `fo2plus.bfs`, `FlatOut2.db` and `padconfig.exe`.

**Bugs:** set `crash_log = 1` in `fo2plus.ini` (section `[debug]`). The game writes what happened to `fo2plus_crash.log`; if it freezes, press **Ctrl+F12** before closing it.

## 12. Credits

*FlatOut 2* belongs to Bugbear Entertainment / Empire Interactive. Christmas music, volume-adjusted and converted to OGG (`LICENSE-xmas-music.txt` lists every track with its author and license):

- Music by Kevin MacLeod ([incompetech.com](https://incompetech.com)), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Sounds from [Free Sounds Library](https://www.freesoundslibrary.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and, for two tracks, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
- Recordings by the United States Air Force Band and other files from [Wikimedia Commons](https://commons.wikimedia.org), public domain or CC0.
- Music from [Pixabay](https://pixabay.com) (Pixabay Content License).
