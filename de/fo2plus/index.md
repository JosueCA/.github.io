---
layout: default
lang: "de"
ref: fo2plus
permalink: /de/fo2plus/
banner_title: "FlatOut 2 - fo2plus"
banner_tagline: "Mod für FlatOut 2 (GOG): LAN-Mehrspieler mit KI-Fahrern, Splitscreen, funktionierender Controller/Gamepad, Turniere, Winter- und Weihnachtswetter, bessere KI und weitere Verbesserungen."
title: "FlatOut 2 - Mod fo2plus (LAN mit KI, Winter und Weihnachten)"
description: "fo2plus, ein Mod für FlatOut 2 (GOG v1.2): KI-Fahrer im LAN-Mehrspieler, Turniere mit Pokalen und Zufallsrennen, Winter und Weihnachten auf 46 Strecken, Splitscreen, funktionierender Controller/Gamepad, verbessertes Fahrverhalten und KI sowie weitere Verbesserungen."
image: /capturas/fo2plus/FO2PLUS.jpg
---

<p align="center">
    <img src="/capturas/fo2plus/FO2PLUS.jpg" style="width: 75%;  max-width: 768px;" alt="FlatOut 2 - fo2plus">
    <br>
    <b>FlatOut 2 - fo2plus</b>
</p>

**fo2plus** ist ein **Mod** für *FlatOut 2* (nur GOG-Version, `setup_flatout_2_1.0_(26697).exe` v1.2). Er bringt **KI-Fahrer in den LAN-Mehrspieler**, **Turniere** mit den Pokalen der Karriere, ein **Winterwetter** und ein **Weihnachtswetter** auf 46 Strecken, **Splitscreen**, **Gamepad in den Menüs**, eine **schwierigere KI** und **weitere Verbesserungen**. Er läuft unter Windows und unter **Linux/Wine**.

Aktuelle Version: **v0.2.2**.

---

## Downloads

[fo2plus auf ModDB herunterladen](https://www.moddb.com/mods/fo2plus)

---

## Inhaltsverzeichnis

1. [Installation](#1-installation)
1. [LAN-Mehrspieler mit KI](#2-lan-mehrspieler-mit-ki)
1. [Turniere](#3-turniere)
1. [Winter und Weihnachten](#4-winter-und-weihnachten)
1. [Splitscreen und Gamepad](#5-splitscreen-und-gamepad)
1. [Fahrverhalten und Autos](#6-fahrverhalten-und-autos)
1. [KI der Gegner](#7-ki-der-gegner)
1. [Grafik und Leistung](#8-grafik-und-leistung)
1. [Optionen in `fo2plus.ini`](#9-optionen-in-fo2plusini)
1. [Ports und Firewall (LAN)](#10-ports-und-firewall-lan)
1. [Deinstallation und Fehlermeldungen](#11-deinstallation-und-fehlermeldungen)
1. [Credits](#12-credits)

---

## 1. Installation

Funktioniert nur mit dem **FlatOut 2 von GOG** (`setup_flatout_2_1.0_(26697).exe` v1.2).

1. Sichere diese Dateien aus dem Spielordner:
   - `FlatOut2.exe`
   - `patch`
1. Kopiere **alle** Dateien aus dem Zip in den Spielordner (den mit `FlatOut2.exe`) und überschreibe, wenn gefragt.

| Datei | Beschreibung |
|---|---|
| `FlatOut2.exe` | Originale ausführbare Datei + Laden von `fo2plus.dll` |
| `fo2plus.dll` | Patches des Mods |
| `fo2plus.bfs` | Geänderte Skripte und Texturen |
| `patch` | Archivliste des Spiels, mit `fo2plus.bfs` am Ende |
| `FlatOut2.db` | Geänderte Datenbank für Autos und Einstellungen |
| `fo2plus.ini` | Optionen des Mods |
| `gamepad.ini` / `padconfig.exe` | Gamepad-Belegung für die Menüs und ihr Einrichtungstool |
| `scenarios/fo2plus_winter.bfs` | Winterstrecken |
| `fo2plus_xmas.bfs` (separat, optional) | Weihnachtswetter: in `scenarios/` kopieren |

## 2. LAN-Mehrspieler mit KI

Mit fo2plus:

- **KI-Fahrer im LAN**: Der Host fügt in der Lobby KI-Fahrer hinzu und entfernt sie; die KI fährt, sammelt Turnierpunkte und erscheint in der Wertung aller Spieler.
- **Allein starten**: Der Host kann ein LAN-Spiel ohne andere Spieler starten, nur gegen die KI.
- **KI auch bei den Stunts**: auf jedem Rechner gleich simuliert, mit denselben Punkten überall.

Alle Spieler brauchen **genau dieselbe Version** des Mods: Stimmt `fo2plus.bfs` nicht überein, ignoriert der Host die Verbindung.

<span id="galeria-multi"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-lan-ai-1"><img src="/capturas/fo2plus/thumbs/lan-ai-1.jpg" alt="LAN-Lobby mit KI-Fahrern" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-2"><img src="/capturas/fo2plus/thumbs/lan-ai-2.jpg" alt="LAN-Rennen gegen die KI" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-3"><img src="/capturas/fo2plus/thumbs/lan-ai-3.jpg" alt="LAN-Rennen gegen die KI (2)" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-4"><img src="/capturas/fo2plus/thumbs/lan-ai-4.jpg" alt="Rennergebnis mit KI" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-5"><img src="/capturas/fo2plus/thumbs/lan-ai-5.jpg" alt="Zuschauen bei einem KI-Fahrer" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-6"><img src="/capturas/fo2plus/thumbs/lan-ai-6.jpg" alt="Endergebnis" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-7"><img src="/capturas/fo2plus/thumbs/lan-ai-7.jpg" alt="Sitzungswertung mit KI" loading="lazy"></a>
  <a href="#img-fo2-lan-options-1"><img src="/capturas/fo2plus/thumbs/lan-options-1.jpg" alt="LAN-Spieloptionen" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-lan-ai-1"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-1.jpg" alt="LAN-Lobby mit KI-Fahrern" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-2"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-2.jpg" alt="LAN-Rennen gegen die KI" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-3"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-3.jpg" alt="LAN-Rennen gegen die KI (2)" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-4"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-4.jpg" alt="Rennergebnis mit KI" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-5"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-5.jpg" alt="Zuschauen bei einem KI-Fahrer" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-6"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-6.jpg" alt="Endergebnis" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-7"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-7.jpg" alt="Sitzungswertung mit KI" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-options-1"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-options-1.jpg" alt="LAN-Spieloptionen" loading="lazy"></div>

## 3. Turniere

- **Karrierepokale als Vorlagen** für Mehrspieler-Turniere.
- **„Mit Zufallsrennen füllen“** füllt bis zu 12 Rennen mit Rennen und Spezialrennen, ohne Streckenwiederholung, mit zufälligem Wetter und 4 bis 6 Runden.
- **Turnierende**: Endwertung mit den Siegern.
- **Wetterwahl** in der Lobby: Normal, Winter, Weihnachten oder Zufall für jedes Rennen oder das ganze Turnier.

<span id="galeria-torneo"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-tournament"><img src="/capturas/fo2plus/thumbs/tournament.jpg" alt="LAN-Turnier erstellen" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset"><img src="/capturas/fo2plus/thumbs/tournament-preset.jpg" alt="Pokal «Street Finals» als Vorlage" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-2"><img src="/capturas/fo2plus/thumbs/tournament-preset-2.jpg" alt="Stunt-Vorlage" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-3"><img src="/capturas/fo2plus/thumbs/tournament-preset-3.jpg" alt="Vorlage Spezialrennen" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-4"><img src="/capturas/fo2plus/thumbs/tournament-preset-4.jpg" alt="Rennliste bearbeiten" loading="lazy"></a>
  <a href="#img-fo2-tournament-5"><img src="/capturas/fo2plus/thumbs/tournament-5.jpg" alt="Rennliste des Turniers" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-tournament"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament.jpg" alt="LAN-Turnier erstellen" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset.jpg" alt="Pokal «Street Finals» als Vorlage" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-2"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-2.jpg" alt="Stunt-Vorlage" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-3"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-3.jpg" alt="Vorlage Spezialrennen" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-4"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-4.jpg" alt="Rennliste bearbeiten" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-5"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-5.jpg" alt="Rennliste des Turniers" loading="lazy"></div>

## 4. Winter und Weihnachten

### Winter

- **46 Winterstrecken**

<span id="galeria-invierno"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-invierno-1"><img src="/capturas/fo2plus/thumbs/invierno-1.jpg" alt="Start im verschneiten Wald" loading="lazy"></a>
  <a href="#img-fo2-invierno-2"><img src="/capturas/fo2plus/thumbs/invierno-2.jpg" alt="Verschneite Bergstraße" loading="lazy"></a>
  <a href="#img-fo2-invierno-3"><img src="/capturas/fo2plus/thumbs/invierno-3.jpg" alt="Start auf dem verschneiten Land" loading="lazy"></a>
  <a href="#img-fo2-invierno-4"><img src="/capturas/fo2plus/thumbs/invierno-4.jpg" alt="Verschneiter Bauernhof" loading="lazy"></a>
  <a href="#img-fo2-invierno-5"><img src="/capturas/fo2plus/thumbs/invierno-5.jpg" alt="Holzbarrieren im Schnee" loading="lazy"></a>
  <a href="#img-fo2-invierno-6"><img src="/capturas/fo2plus/thumbs/invierno-6.jpg" alt="Verschneiter Ort" loading="lazy"></a>
  <a href="#img-fo2-invierno-7"><img src="/capturas/fo2plus/thumbs/invierno-7.jpg" alt="Wüstenort mit Schnee" loading="lazy"></a>
  <a href="#img-fo2-invierno-8"><img src="/capturas/fo2plus/thumbs/invierno-8.jpg" alt="Verschneite Straßen der Stadt" loading="lazy"></a>
  <a href="#img-fo2-invierno-9"><img src="/capturas/fo2plus/thumbs/invierno-9.jpg" alt="Stadt mit Schneefall" loading="lazy"></a>
  <a href="#img-fo2-invierno-10"><img src="/capturas/fo2plus/thumbs/invierno-10.jpg" alt="Verschneite Überführung" loading="lazy"></a>
  <a href="#img-fo2-invierno-11"><img src="/capturas/fo2plus/thumbs/invierno-11.jpg" alt="Verschneite Wüste mit Gegnern" loading="lazy"></a>
  <a href="#img-fo2-invierno-12"><img src="/capturas/fo2plus/thumbs/invierno-12.jpg" alt="Verschneite Wüstenstraße" loading="lazy"></a>
  <a href="#img-fo2-invierno-13"><img src="/capturas/fo2plus/thumbs/invierno-13.jpg" alt="Verschneite Rennstrecke" loading="lazy"></a>
  <a href="#img-fo2-invierno-14"><img src="/capturas/fo2plus/thumbs/invierno-14.jpg" alt="Nitro-Crash im Schnee" loading="lazy"></a>
  <a href="#img-fo2-invierno-15"><img src="/capturas/fo2plus/thumbs/invierno-15.jpg" alt="Derby in einem verschneiten Stadion" loading="lazy"></a>
  <a href="#img-fo2-invierno-16"><img src="/capturas/fo2plus/thumbs/invierno-16.jpg" alt="Schnee-Derby: Zusammenstoß" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-invierno-1"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-1.jpg" alt="Start im verschneiten Wald" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-2"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-2.jpg" alt="Verschneite Bergstraße" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-3"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-3.jpg" alt="Start auf dem verschneiten Land" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-4"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-4.jpg" alt="Verschneiter Bauernhof" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-5"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-5.jpg" alt="Holzbarrieren im Schnee" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-6"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-6.jpg" alt="Verschneiter Ort" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-7"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-7.jpg" alt="Wüstenort mit Schnee" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-8"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-8.jpg" alt="Verschneite Straßen der Stadt" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-9"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-9.jpg" alt="Stadt mit Schneefall" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-10"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-10.jpg" alt="Verschneite Überführung" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-11"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-11.jpg" alt="Verschneite Wüste mit Gegnern" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-12"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-12.jpg" alt="Verschneite Wüstenstraße" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-13"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-13.jpg" alt="Verschneite Rennstrecke" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-14"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-14.jpg" alt="Nitro-Crash im Schnee" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-15"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-15.jpg" alt="Derby in einem verschneiten Stadion" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-16"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-16.jpg" alt="Schnee-Derby: Zusammenstoß" loading="lazy"></div>

### Weihnachten (optional)

Wird aktiviert, indem man `fo2plus_xmas.bfs` nach `scenarios/` kopiert (benötigt den Winter).

- **46 Weihnachtsstrecken**
- **Weihnachtsklänge**
- **Weihnachtsmusik**

<span id="galeria-navidad"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-navidad-1"><img src="/capturas/fo2plus/thumbs/navidad-1.jpg" alt="Nachtstart mit Lichtern an der Geraden" loading="lazy"></a>
  <a href="#img-fo2-navidad-2"><img src="/capturas/fo2plus/thumbs/navidad-2.jpg" alt="Verschneite Rennstrecke bei Nacht" loading="lazy"></a>
  <a href="#img-fo2-navidad-3"><img src="/capturas/fo2plus/thumbs/navidad-3.jpg" alt="Start im verschneiten Wald" loading="lazy"></a>
  <a href="#img-fo2-navidad-4"><img src="/capturas/fo2plus/thumbs/navidad-4.jpg" alt="Weihnachtslichter an der Strecke" loading="lazy"></a>
  <a href="#img-fo2-navidad-5"><img src="/capturas/fo2plus/thumbs/navidad-5.jpg" alt="Leuchtende Pfeilschilder in der Kurve" loading="lazy"></a>
  <a href="#img-fo2-navidad-6"><img src="/capturas/fo2plus/thumbs/navidad-6.jpg" alt="Verschneiter Wald bei Nacht" loading="lazy"></a>
  <a href="#img-fo2-navidad-7"><img src="/capturas/fo2plus/thumbs/navidad-7.jpg" alt="Verschneite Bergstraße" loading="lazy"></a>
  <a href="#img-fo2-navidad-8"><img src="/capturas/fo2plus/thumbs/navidad-8.jpg" alt="Schild «Happy New Year»" loading="lazy"></a>
  <a href="#img-fo2-navidad-9"><img src="/capturas/fo2plus/thumbs/navidad-9.jpg" alt="Gegner im nächtlichen Wald" loading="lazy"></a>
  <a href="#img-fo2-navidad-10"><img src="/capturas/fo2plus/thumbs/navidad-10.jpg" alt="Unfall im verschneiten Wald" loading="lazy"></a>
  <a href="#img-fo2-navidad-11"><img src="/capturas/fo2plus/thumbs/navidad-11.jpg" alt="Weihnachtsschilder im Wald" loading="lazy"></a>
  <a href="#img-fo2-navidad-12"><img src="/capturas/fo2plus/thumbs/navidad-12.jpg" alt="Ovalkurs bei Nacht" loading="lazy"></a>
  <a href="#img-fo2-navidad-13"><img src="/capturas/fo2plus/thumbs/navidad-13.jpg" alt="Lichtergirlanden auf den Dächern" loading="lazy"></a>
  <a href="#img-fo2-navidad-14"><img src="/capturas/fo2plus/thumbs/navidad-14.jpg" alt="Stadion mit Weihnachtsschildern" loading="lazy"></a>
  <a href="#img-fo2-navidad-15"><img src="/capturas/fo2plus/thumbs/navidad-15.jpg" alt="Verschneites Stadion mit Girlanden" loading="lazy"></a>
  <a href="#img-fo2-navidad-16"><img src="/capturas/fo2plus/thumbs/navidad-16.jpg" alt="Nacht-Derby im Schnee" loading="lazy"></a>
  <a href="#img-fo2-navidad-17"><img src="/capturas/fo2plus/thumbs/navidad-17.jpg" alt="Nacht-Derby: Zusammenstoß" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-navidad-1"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-1.jpg" alt="Nachtstart mit Lichtern an der Geraden" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-2"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-2.jpg" alt="Verschneite Rennstrecke bei Nacht" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-3"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-3.jpg" alt="Start im verschneiten Wald" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-4"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-4.jpg" alt="Weihnachtslichter an der Strecke" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-5"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-5.jpg" alt="Leuchtende Pfeilschilder in der Kurve" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-6"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-6.jpg" alt="Verschneiter Wald bei Nacht" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-7"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-7.jpg" alt="Verschneite Bergstraße" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-8"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-8.jpg" alt="Schild «Happy New Year»" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-9"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-9.jpg" alt="Gegner im nächtlichen Wald" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-10"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-10.jpg" alt="Unfall im verschneiten Wald" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-11"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-11.jpg" alt="Weihnachtsschilder im Wald" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-12"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-12.jpg" alt="Ovalkurs bei Nacht" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-13"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-13.jpg" alt="Lichtergirlanden auf den Dächern" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-14"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-14.jpg" alt="Stadion mit Weihnachtsschildern" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-15"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-15.jpg" alt="Verschneites Stadion mit Girlanden" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-16"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-16.jpg" alt="Nacht-Derby im Schnee" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-17"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-17.jpg" alt="Nacht-Derby: Zusammenstoß" loading="lazy"></div>

## 5. Splitscreen und Gamepad

- **Splitscreen**

<span id="galeria-split"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-sp-1"><img src="/capturas/fo2plus/thumbs/sp-1.jpg" alt="Splitscreen-Menü: Spieler und Autos" loading="lazy"></a>
  <a href="#img-fo2-sp-2"><img src="/capturas/fo2plus/thumbs/sp-2.jpg" alt="Controller wählen: Tastatur" loading="lazy"></a>
  <a href="#img-fo2-sp-3"><img src="/capturas/fo2plus/thumbs/sp-3.jpg" alt="Controller wählen: Gamepad" loading="lazy"></a>
  <a href="#img-fo2-sp-4"><img src="/capturas/fo2plus/thumbs/sp-4.jpg" alt="Pausenmenü im Splitscreen" loading="lazy"></a>
  <a href="#img-fo2-sp-5"><img src="/capturas/fo2plus/thumbs/sp-5.jpg" alt="Splitscreen-Rennen" loading="lazy"></a>
  <a href="#img-fo2-sp-6"><img src="/capturas/fo2plus/thumbs/sp-6.jpg" alt="Splitscreen-Rennen (2)" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-sp-1"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-1.jpg" alt="Splitscreen-Menü: Spieler und Autos" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-2"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-2.jpg" alt="Controller wählen: Tastatur" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-3"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-3.jpg" alt="Controller wählen: Gamepad" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-4"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-4.jpg" alt="Pausenmenü im Splitscreen" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-5"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-5.jpg" alt="Splitscreen-Rennen" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-6"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-6.jpg" alt="Splitscreen-Rennen (2)" loading="lazy"></div>

### Gamepad einrichten (`padconfig.exe`)

Das Gamepad in den Menüs ist standardmäßig aus (`remap = 0`), und die Standardbelegung passt zu einem Xbox-Controller. Wenn deine Tasten nicht stimmen:

1. Starte `padconfig.exe` aus dem Spielordner (neben `FlatOut2.exe`).
1. Klicke auf **Start** und drücke jedes abgefragte Bedienelement. **Skip** lässt eines unbelegt; **Redo selected** (oder Doppelklick) wiederholt es und **Clear selected** löscht es.
1. Prüfe das Ergebnis live unter **Mapped:**.
1. Klicke auf **Save**: Die Belegung wird für alle Gamepads oder nur für Joystick 1 oder 2 in `gamepad.ini` gespeichert. Mit dem Häkchen wird auch `remap = 1` in `fo2plus.ini` gesetzt.
1. Starte das Spiel neu.
1. Gehe im Spiel zu **Optionen > Steuerung** und stelle **Tastatur** auf **Gamepad** um. Wenn du willst, kannst du dort auch die Gamepad-Steuerung ändern.

## 6. Fahrverhalten und Autos

- Verbessertes Fahrverhalten von School Bus, Truck, Ventura, Chili Pepper, Speedshifter, Terrator, Speedevil, Bullet GT und Road King

## 7. KI der Gegner

- **Schwere KI** in allen Rennen

## 8. Grafik und Leistung

- **Kein Sepiaton** im Farbfilter.
- **Größere Sichtweite**
- Mehr Speicher für Lua

## 9. Optionen in `fo2plus.ini`

| Abschnitt | Option | Standard | Wirkung |
|---|---|---|---|
| `[gamepad]` | `remap` | 0 | Gamepad in den Menüs gemäß `gamepad.ini` |
| `[video]` | `frame_pacing` | 0 | Verteilt die Physikschritte gleichmäßig auf die Frames |
| `[video]` | `vsync` | 1 | Vertikale Synchronisation |
| `[video]` | `grass_dist` | 150 | Grasentfernung, % des Originals (50–1000) |
| `[video]` | `tree_dist` | 150 | Entfernung des 3D-Baummodells, % (50–1000) |
| `[video]` | `dyn_lod` | 200 | Entfernung des detaillierten Prop-Modells, % (50–1000) |
| `[video]` | `snowfall` | 100 | Schneefall, % (0–200; 0 = aus) |
| `[video]` | `fog` | 1 | Winternebel: 0 aus, 1 Direct3D, 2 in Schichten |
| `[video]` | `xmas_lights` | 100 | Helligkeit der Weihnachtslichter, % (0–200) |
| `[sound]` | `xmas_music` | 0 | Weihnachtsmusik (schaltet sich mit dem Weihnachtswetter selbst ein) |
| `[debug]` | `crash_log` | 0 | Schreibt `fo2plus_crash.log` bei einem Absturz |

## 10. Ports und Firewall (LAN)

Das Spiel nutzt die UDP-Ports **23756** (Spiel) und **23757** (LAN-Suche). Die Antwort des Hosts kommt per Broadcast, daher müssen die Ports auf **allen** Rechnern offen sein:

- **Windows:** `FlatOut2.exe` in der Windows-Defender-Firewall für das **private** Netzwerk zulassen.
- **Linux (ufw):** `sudo ufw allow from 192.168.1.0/24 to any port 23756:23767 proto udp` (`192.168.1.0/24` durch dein lokales Netz ersetzen).

Für zwei Spielkopien auf einem Rechner gib der zweiten andere Ports in `Savegame/options.cfg` (z. B. `Port=23766`, `BroadcastPort=23767`). Erscheint das Spiel nicht in der Liste, tritt per IP bei: `-lan -join=HOST_IP:23756`.

## 11. Deinstallation und Fehlermeldungen

**Deinstallation:** `FlatOut2.exe` und `patch` aus der Sicherung wiederherstellen und `fo2plus.dll`, `fo2plus.bfs`, `FlatOut2.db` und `padconfig.exe` löschen.

**Fehler:** `crash_log = 1` in `fo2plus.ini` setzen (Abschnitt `[debug]`). Das Spiel schreibt das Geschehene in `fo2plus_crash.log`; hängt es, vor dem Schließen **Strg+F12** drücken.

## 12. Credits

*FlatOut 2* gehört Bugbear Entertainment / Empire Interactive. Weihnachtsmusik, in der Lautstärke angepasst und in OGG umgewandelt (`LICENSE-xmas-music.txt` listet jeden Titel mit Urheber und Lizenz):

- Musik von Kevin MacLeod ([incompetech.com](https://incompetech.com)), Lizenz [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Klänge von [Free Sounds Library](https://www.freesoundslibrary.com), Lizenz [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) und, bei zwei Titeln, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
- Aufnahmen der United States Air Force Band und weitere Dateien von [Wikimedia Commons](https://commons.wikimedia.org), gemeinfrei oder CC0.
- Musik von [Pixabay](https://pixabay.com) (Pixabay Content License).
