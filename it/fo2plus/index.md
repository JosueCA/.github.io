---
layout: default
lang: "it"
ref: fo2plus
permalink: /it/fo2plus/
banner_title: "FlatOut 2 - fo2plus"
banner_tagline: "Mod per FlatOut 2 (GOG): multigiocatore LAN con piloti IA, schermo condiviso, controller/gamepad funzionante, tornei, meteo invernale e natalizio, IA migliore e altri miglioramenti."
title: "FlatOut 2 - Mod fo2plus (LAN con IA, inverno e Natale)"
description: "fo2plus, mod per FlatOut 2 (GOG v1.2): piloti IA nel multigiocatore LAN, tornei con coppe e gare casuali, inverno e Natale su 46 piste, schermo condiviso, controller/gamepad funzionante, guida e IA migliorate e altri miglioramenti."
image: /capturas/fo2plus/FO2PLUS.jpg
---

<p align="center">
    <img src="/capturas/fo2plus/FO2PLUS.jpg" style="width: 75%;  max-width: 768px;" alt="FlatOut 2 - fo2plus">
    <br>
    <b>FlatOut 2 - fo2plus</b>
</p>

**fo2plus** è una **mod** per *FlatOut 2* (solo edizione GOG, `setup_flatout_2_1.0_(26697).exe` v1.2). Aggiunge **piloti IA al multigiocatore LAN**, **tornei** con le coppe della carriera, un **meteo invernale** e uno **natalizio** su 46 piste, lo **schermo condiviso**, il **gamepad nei menu**, un'**IA più difficile** e **altri miglioramenti**. Funziona su Windows e su **Linux/Wine**.

Versione attuale: **v0.2.2**.

---

## Download

[Scarica fo2plus su ModDB](https://www.moddb.com/mods/fo2plus)

---

## Indice

1. [Installazione](#1-installazione)
1. [Multigiocatore LAN con IA](#2-multigiocatore-lan-con-ia)
1. [Tornei](#3-tornei)
1. [Inverno e Natale](#4-inverno-e-natale)
1. [Schermo condiviso e gamepad](#5-schermo-condiviso-e-gamepad)
1. [Guida e auto](#6-guida-e-auto)
1. [IA degli avversari](#7-ia-degli-avversari)
1. [Grafica e prestazioni](#8-grafica-e-prestazioni)
1. [Opzioni di `fo2plus.ini`](#9-opzioni-di-fo2plusini)
1. [Porte e firewall (LAN)](#10-porte-e-firewall-lan)
1. [Disinstallare e segnalare bug](#11-disinstallare-e-segnalare-bug)
1. [Crediti](#12-crediti)

---

## 1. Installazione

Funziona solo con il **FlatOut 2 di GOG** (`setup_flatout_2_1.0_(26697).exe` v1.2).

1. Fai una copia di sicurezza di questi file della cartella del gioco:
   - `FlatOut2.exe`
   - `patch`
1. Copia **tutti** i file dello zip nella cartella del gioco (quella che contiene `FlatOut2.exe`) e sovrascrivi quando richiesto.

| File | Descrizione |
|---|---|
| `FlatOut2.exe` | Eseguibile originale + caricamento di `fo2plus.dll` |
| `fo2plus.dll` | Patch della mod |
| `fo2plus.bfs` | Script e texture modificati |
| `patch` | Elenco degli archivi del gioco, con `fo2plus.bfs` in fondo |
| `FlatOut2.db` | Database di auto e impostazioni modificato |
| `fo2plus.ini` | Opzioni della mod |
| `gamepad.ini` / `padconfig.exe` | Mappatura del gamepad nei menu e il suo assistente |
| `scenarios/fo2plus_winter.bfs` | Piste invernali |
| `fo2plus_xmas.bfs` (a parte, opzionale) | Meteo natalizio: da copiare in `scenarios/` |

## 2. Multigiocatore LAN con IA

Con fo2plus:

- **Piloti IA in LAN**: l'host aggiunge e toglie piloti IA nella lobby; l'IA corre, fa punti nel torneo e compare nella classifica di tutti i giocatori.
- **Iniziare da solo**: l'host può avviare una partita LAN senza nessun altro, solo contro l'IA.
- **IA anche nelle acrobazie** (*stunt*): simulata allo stesso modo su ogni macchina, con gli stessi punteggi ovunque.

Tutti i giocatori devono avere **esattamente la stessa versione** della mod: se `fo2plus.bfs` non coincide, l'host ignora la connessione.

<span id="galeria-multi"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-lan-ai-1"><img src="/capturas/fo2plus/thumbs/lan-ai-1.jpg" alt="Lobby LAN con piloti IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-2"><img src="/capturas/fo2plus/thumbs/lan-ai-2.jpg" alt="Gara LAN contro l'IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-3"><img src="/capturas/fo2plus/thumbs/lan-ai-3.jpg" alt="Gara LAN contro l'IA (2)" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-4"><img src="/capturas/fo2plus/thumbs/lan-ai-4.jpg" alt="Risultati della gara con IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-5"><img src="/capturas/fo2plus/thumbs/lan-ai-5.jpg" alt="Spettatore di un pilota IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-6"><img src="/capturas/fo2plus/thumbs/lan-ai-6.jpg" alt="Risultati finali" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-7"><img src="/capturas/fo2plus/thumbs/lan-ai-7.jpg" alt="Classifica della sessione con IA" loading="lazy"></a>
  <a href="#img-fo2-lan-options-1"><img src="/capturas/fo2plus/thumbs/lan-options-1.jpg" alt="Opzioni della partita LAN" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-lan-ai-1"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-1.jpg" alt="Lobby LAN con piloti IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-2"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-2.jpg" alt="Gara LAN contro l'IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-3"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-3.jpg" alt="Gara LAN contro l'IA (2)" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-4"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-4.jpg" alt="Risultati della gara con IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-5"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-5.jpg" alt="Spettatore di un pilota IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-6"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-6.jpg" alt="Risultati finali" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-7"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-7.jpg" alt="Classifica della sessione con IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-options-1"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-options-1.jpg" alt="Opzioni della partita LAN" loading="lazy"></div>

## 3. Tornei

- **Coppe della carriera come preset** di torneo multigiocatore.
- **«Riempi con gare casuali»** riempie fino a 12 prove con gare e prove speciali, senza ripetere pista, con meteo casuale e da 4 a 6 giri.
- **Fine del torneo**: classifica finale con i vincitori.
- **Selettore del meteo** nella lobby: Normale, Inverno, Natale o Casuale per ogni prova o per tutto il torneo.

<span id="galeria-torneo"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-tournament"><img src="/capturas/fo2plus/thumbs/tournament.jpg" alt="Crea un torneo LAN" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset"><img src="/capturas/fo2plus/thumbs/tournament-preset.jpg" alt="Coppa «Street Finals» come preset" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-2"><img src="/capturas/fo2plus/thumbs/tournament-preset-2.jpg" alt="Preset acrobazie" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-3"><img src="/capturas/fo2plus/thumbs/tournament-preset-3.jpg" alt="Preset prove speciali" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-4"><img src="/capturas/fo2plus/thumbs/tournament-preset-4.jpg" alt="Modifica della coda di prove" loading="lazy"></a>
  <a href="#img-fo2-tournament-5"><img src="/capturas/fo2plus/thumbs/tournament-5.jpg" alt="Coda di prove del torneo" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-tournament"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament.jpg" alt="Crea un torneo LAN" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset.jpg" alt="Coppa «Street Finals» come preset" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-2"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-2.jpg" alt="Preset acrobazie" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-3"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-3.jpg" alt="Preset prove speciali" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-4"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-4.jpg" alt="Modifica della coda di prove" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-5"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-5.jpg" alt="Coda di prove del torneo" loading="lazy"></div>

## 4. Inverno e Natale

### Inverno

- **46 piste invernali**

<span id="galeria-invierno"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-invierno-1"><img src="/capturas/fo2plus/thumbs/invierno-1.jpg" alt="Partenza nel bosco innevato" loading="lazy"></a>
  <a href="#img-fo2-invierno-2"><img src="/capturas/fo2plus/thumbs/invierno-2.jpg" alt="Strada di montagna innevata" loading="lazy"></a>
  <a href="#img-fo2-invierno-3"><img src="/capturas/fo2plus/thumbs/invierno-3.jpg" alt="Partenza nella campagna innevata" loading="lazy"></a>
  <a href="#img-fo2-invierno-4"><img src="/capturas/fo2plus/thumbs/invierno-4.jpg" alt="Fattoria innevata" loading="lazy"></a>
  <a href="#img-fo2-invierno-5"><img src="/capturas/fo2plus/thumbs/invierno-5.jpg" alt="Barriere di legno nella neve" loading="lazy"></a>
  <a href="#img-fo2-invierno-6"><img src="/capturas/fo2plus/thumbs/invierno-6.jpg" alt="Paese innevato" loading="lazy"></a>
  <a href="#img-fo2-invierno-7"><img src="/capturas/fo2plus/thumbs/invierno-7.jpg" alt="Paese del deserto con la neve" loading="lazy"></a>
  <a href="#img-fo2-invierno-8"><img src="/capturas/fo2plus/thumbs/invierno-8.jpg" alt="Strade innevate della città" loading="lazy"></a>
  <a href="#img-fo2-invierno-9"><img src="/capturas/fo2plus/thumbs/invierno-9.jpg" alt="Città con neve che cade" loading="lazy"></a>
  <a href="#img-fo2-invierno-10"><img src="/capturas/fo2plus/thumbs/invierno-10.jpg" alt="Cavalcavia innevato" loading="lazy"></a>
  <a href="#img-fo2-invierno-11"><img src="/capturas/fo2plus/thumbs/invierno-11.jpg" alt="Deserto innevato con rivali" loading="lazy"></a>
  <a href="#img-fo2-invierno-12"><img src="/capturas/fo2plus/thumbs/invierno-12.jpg" alt="Strada del deserto innevata" loading="lazy"></a>
  <a href="#img-fo2-invierno-13"><img src="/capturas/fo2plus/thumbs/invierno-13.jpg" alt="Circuito innevato" loading="lazy"></a>
  <a href="#img-fo2-invierno-14"><img src="/capturas/fo2plus/thumbs/invierno-14.jpg" alt="Scontro col nitro nella neve" loading="lazy"></a>
  <a href="#img-fo2-invierno-15"><img src="/capturas/fo2plus/thumbs/invierno-15.jpg" alt="Derby in uno stadio innevato" loading="lazy"></a>
  <a href="#img-fo2-invierno-16"><img src="/capturas/fo2plus/thumbs/invierno-16.jpg" alt="Derby innevato: scontro" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-invierno-1"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-1.jpg" alt="Partenza nel bosco innevato" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-2"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-2.jpg" alt="Strada di montagna innevata" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-3"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-3.jpg" alt="Partenza nella campagna innevata" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-4"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-4.jpg" alt="Fattoria innevata" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-5"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-5.jpg" alt="Barriere di legno nella neve" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-6"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-6.jpg" alt="Paese innevato" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-7"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-7.jpg" alt="Paese del deserto con la neve" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-8"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-8.jpg" alt="Strade innevate della città" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-9"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-9.jpg" alt="Città con neve che cade" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-10"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-10.jpg" alt="Cavalcavia innevato" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-11"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-11.jpg" alt="Deserto innevato con rivali" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-12"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-12.jpg" alt="Strada del deserto innevata" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-13"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-13.jpg" alt="Circuito innevato" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-14"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-14.jpg" alt="Scontro col nitro nella neve" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-15"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-15.jpg" alt="Derby in uno stadio innevato" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-16"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-16.jpg" alt="Derby innevato: scontro" loading="lazy"></div>

### Natale (opzionale)

Si attiva copiando `fo2plus_xmas.bfs` in `scenarios/` (richiede l'inverno).

- **46 piste natalizie**
- **Suoni di Natale**
- **Musica di Natale**

<span id="galeria-navidad"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-navidad-1"><img src="/capturas/fo2plus/thumbs/navidad-1.jpg" alt="Partenza notturna con luci sul rettilineo" loading="lazy"></a>
  <a href="#img-fo2-navidad-2"><img src="/capturas/fo2plus/thumbs/navidad-2.jpg" alt="Circuito innevato di notte" loading="lazy"></a>
  <a href="#img-fo2-navidad-3"><img src="/capturas/fo2plus/thumbs/navidad-3.jpg" alt="Partenza nel bosco innevato" loading="lazy"></a>
  <a href="#img-fo2-navidad-4"><img src="/capturas/fo2plus/thumbs/navidad-4.jpg" alt="Luci di Natale a bordo pista" loading="lazy"></a>
  <a href="#img-fo2-navidad-5"><img src="/capturas/fo2plus/thumbs/navidad-5.jpg" alt="Chevron luminosi in curva" loading="lazy"></a>
  <a href="#img-fo2-navidad-6"><img src="/capturas/fo2plus/thumbs/navidad-6.jpg" alt="Bosco innevato di notte" loading="lazy"></a>
  <a href="#img-fo2-navidad-7"><img src="/capturas/fo2plus/thumbs/navidad-7.jpg" alt="Strada di montagna innevata" loading="lazy"></a>
  <a href="#img-fo2-navidad-8"><img src="/capturas/fo2plus/thumbs/navidad-8.jpg" alt="Cartello «Happy New Year»" loading="lazy"></a>
  <a href="#img-fo2-navidad-9"><img src="/capturas/fo2plus/thumbs/navidad-9.jpg" alt="Rivali nel bosco di notte" loading="lazy"></a>
  <a href="#img-fo2-navidad-10"><img src="/capturas/fo2plus/thumbs/navidad-10.jpg" alt="Incidente nel bosco innevato" loading="lazy"></a>
  <a href="#img-fo2-navidad-11"><img src="/capturas/fo2plus/thumbs/navidad-11.jpg" alt="Cartelli natalizi nel bosco" loading="lazy"></a>
  <a href="#img-fo2-navidad-12"><img src="/capturas/fo2plus/thumbs/navidad-12.jpg" alt="Circuito ovale di notte" loading="lazy"></a>
  <a href="#img-fo2-navidad-13"><img src="/capturas/fo2plus/thumbs/navidad-13.jpg" alt="Ghirlande luminose sui tetti" loading="lazy"></a>
  <a href="#img-fo2-navidad-14"><img src="/capturas/fo2plus/thumbs/navidad-14.jpg" alt="Stadio con cartelli natalizi" loading="lazy"></a>
  <a href="#img-fo2-navidad-15"><img src="/capturas/fo2plus/thumbs/navidad-15.jpg" alt="Stadio innevato con ghirlande" loading="lazy"></a>
  <a href="#img-fo2-navidad-16"><img src="/capturas/fo2plus/thumbs/navidad-16.jpg" alt="Derby notturno nella neve" loading="lazy"></a>
  <a href="#img-fo2-navidad-17"><img src="/capturas/fo2plus/thumbs/navidad-17.jpg" alt="Derby notturno: scontro" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-navidad-1"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-1.jpg" alt="Partenza notturna con luci sul rettilineo" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-2"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-2.jpg" alt="Circuito innevato di notte" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-3"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-3.jpg" alt="Partenza nel bosco innevato" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-4"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-4.jpg" alt="Luci di Natale a bordo pista" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-5"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-5.jpg" alt="Chevron luminosi in curva" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-6"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-6.jpg" alt="Bosco innevato di notte" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-7"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-7.jpg" alt="Strada di montagna innevata" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-8"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-8.jpg" alt="Cartello «Happy New Year»" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-9"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-9.jpg" alt="Rivali nel bosco di notte" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-10"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-10.jpg" alt="Incidente nel bosco innevato" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-11"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-11.jpg" alt="Cartelli natalizi nel bosco" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-12"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-12.jpg" alt="Circuito ovale di notte" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-13"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-13.jpg" alt="Ghirlande luminose sui tetti" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-14"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-14.jpg" alt="Stadio con cartelli natalizi" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-15"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-15.jpg" alt="Stadio innevato con ghirlande" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-16"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-16.jpg" alt="Derby notturno nella neve" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-17"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-17.jpg" alt="Derby notturno: scontro" loading="lazy"></div>

## 5. Schermo condiviso e gamepad

- **Schermo condiviso**

<span id="galeria-split"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-sp-1"><img src="/capturas/fo2plus/thumbs/sp-1.jpg" alt="Menu schermo condiviso: giocatori e auto" loading="lazy"></a>
  <a href="#img-fo2-sp-2"><img src="/capturas/fo2plus/thumbs/sp-2.jpg" alt="Scelta del controller: tastiera" loading="lazy"></a>
  <a href="#img-fo2-sp-3"><img src="/capturas/fo2plus/thumbs/sp-3.jpg" alt="Scelta del controller: gamepad" loading="lazy"></a>
  <a href="#img-fo2-sp-4"><img src="/capturas/fo2plus/thumbs/sp-4.jpg" alt="Menu di pausa a schermo condiviso" loading="lazy"></a>
  <a href="#img-fo2-sp-5"><img src="/capturas/fo2plus/thumbs/sp-5.jpg" alt="Gara a schermo condiviso" loading="lazy"></a>
  <a href="#img-fo2-sp-6"><img src="/capturas/fo2plus/thumbs/sp-6.jpg" alt="Gara a schermo condiviso (2)" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-sp-1"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-1.jpg" alt="Menu schermo condiviso: giocatori e auto" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-2"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-2.jpg" alt="Scelta del controller: tastiera" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-3"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-3.jpg" alt="Scelta del controller: gamepad" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-4"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-4.jpg" alt="Menu di pausa a schermo condiviso" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-5"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-5.jpg" alt="Gara a schermo condiviso" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-6"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-6.jpg" alt="Gara a schermo condiviso (2)" loading="lazy"></div>

### Configurare il gamepad (`padconfig.exe`)

Il gamepad nei menu è disattivato di default (`remap = 0`) e la mappatura predefinita è quella di un controller Xbox. Se i tuoi pulsanti non corrispondono:

1. Avvia `padconfig.exe` dalla cartella del gioco (accanto a `FlatOut2.exe`).
1. Fai clic su **Start** e premi ogni comando richiesto. **Skip** ne lascia uno non assegnato; **Redo selected** (o doppio clic) lo ripete e **Clear selected** lo cancella.
1. Controlla il risultato dal vivo in **Mapped:**.
1. Fai clic su **Save**: la mappatura viene salvata in `gamepad.ini` per tutti i gamepad o solo per il joystick 1 o 2. Con la casella spuntata, imposta anche `remap = 1` in `fo2plus.ini`.
1. Riavvia il gioco.
1. Nel gioco, vai su **Opzioni > Controlli** e cambia **Tastiera** con **Gamepad**. Se vuoi, puoi cambiare lì anche i controlli del gamepad.

## 6. Guida e auto

- Guida migliorata di School Bus, Truck, Ventura, Chili Pepper, Speedshifter, Terrator, Speedevil, Bullet GT e Road King

## 7. IA degli avversari

- **IA difficile** in tutte le gare

## 8. Grafica e prestazioni

- **Senza la tinta seppia** del filtro colore.
- **Maggiore distanza visiva**
- Più memoria assegnata a Lua

## 9. Opzioni di `fo2plus.ini`

| Sezione | Opzione | Predefinito | Cosa fa |
|---|---|---|---|
| `[gamepad]` | `remap` | 0 | Gamepad nei menu secondo `gamepad.ini` |
| `[video]` | `frame_pacing` | 0 | Distribuisce i passi di fisica in modo uniforme tra i fotogrammi |
| `[video]` | `vsync` | 1 | Sincronizzazione verticale |
| `[video]` | `grass_dist` | 150 | Distanza dell'erba, % dell'originale (50–1000) |
| `[video]` | `tree_dist` | 150 | Distanza del modello 3D degli alberi, % (50–1000) |
| `[video]` | `dyn_lod` | 200 | Distanza del modello dettagliato degli oggetti, % (50–1000) |
| `[video]` | `snowfall` | 100 | Neve che cade, % (0–200; 0 = disattivata) |
| `[video]` | `fog` | 1 | Nebbia invernale: 0 no, 1 Direct3D, 2 a strati |
| `[video]` | `xmas_lights` | 100 | Luminosità delle luci di Natale, % (0–200) |
| `[sound]` | `xmas_music` | 0 | Musica di Natale (si attiva da sola con il meteo natalizio) |
| `[debug]` | `crash_log` | 0 | Scrive `fo2plus_crash.log` se il gioco va in crash |

## 10. Porte e firewall (LAN)

Il gioco usa le porte UDP **23756** (partita) e **23757** (ricerca LAN). La risposta dell'host arriva in broadcast, quindi le porte vanno aperte su **tutte** le macchine:

- **Windows:** consenti `FlatOut2.exe` in Windows Defender Firewall per la rete **privata**.
- **Linux (ufw):** `sudo ufw allow from 192.168.1.0/24 to any port 23756:23767 proto udp` (sostituisci `192.168.1.0/24` con la tua rete locale).

Per due copie del gioco su una macchina, assegna alla seconda altre porte in `Savegame/options.cfg` (per esempio `Port=23766`, `BroadcastPort=23767`). Se la partita non compare nell'elenco, unisciti per IP con `-lan -join=IP_HOST:23756`.

## 11. Disinstallare e segnalare bug

**Disinstallare:** ripristina `FlatOut2.exe` e `patch` dalla copia di sicurezza ed elimina `fo2plus.dll`, `fo2plus.bfs`, `FlatOut2.db` e `padconfig.exe`.

**Bug:** imposta `crash_log = 1` in `fo2plus.ini` (sezione `[debug]`). Il gioco scrive cosa è successo in `fo2plus_crash.log`; se si blocca, premi **Ctrl+F12** prima di chiuderlo.

## 12. Crediti

*FlatOut 2* appartiene a Bugbear Entertainment / Empire Interactive. Musica di Natale, con volume regolato e convertita in OGG (`LICENSE-xmas-music.txt` elenca ogni brano con autore e licenza):

- Musica di Kevin MacLeod ([incompetech.com](https://incompetech.com)), licenza [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Suoni da [Free Sounds Library](https://www.freesoundslibrary.com), licenza [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) e, per due brani, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
- Registrazioni della United States Air Force Band e altri file da [Wikimedia Commons](https://commons.wikimedia.org), pubblico dominio o CC0.
- Musica da [Pixabay](https://pixabay.com) (Pixabay Content License).
