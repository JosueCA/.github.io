---
layout: default
lang: "fr"
ref: fo2plus
permalink: /fr/fo2plus/
banner_title: "FlatOut 2 - fo2plus"
banner_tagline: "Mod pour FlatOut 2 (GOG) : multijoueur LAN avec pilotes IA, écran partagé, manette/gamepad fonctionnelle, tournois, météo d'hiver et de Noël, meilleure IA et autres améliorations."
title: "FlatOut 2 - Mod fo2plus (LAN avec IA, hiver et Noël)"
description: "fo2plus, un mod pour FlatOut 2 (GOG v1.2) : pilotes IA en multijoueur LAN, tournois avec coupes et courses aléatoires, hiver et Noël sur 46 circuits, écran partagé, manette/gamepad fonctionnelle, conduite et IA améliorées et autres améliorations."
image: /capturas/fo2plus/FO2PLUS.jpg
---

<p align="center">
    <img src="/capturas/fo2plus/FO2PLUS.jpg" style="width: 75%;  max-width: 768px;" alt="FlatOut 2 - fo2plus">
    <br>
    <b>FlatOut 2 - fo2plus</b>
</p>

**fo2plus** est un **mod** pour *FlatOut 2* (édition GOG uniquement, `setup_flatout_2_1.0_(26697).exe` v1.2). Il ajoute des **pilotes IA au multijoueur LAN**, des **tournois** avec les coupes de la carrière, une **météo d'hiver** et une **météo de Noël** sur 46 circuits, l'**écran partagé**, la **manette dans les menus**, une **IA plus difficile** et **d'autres améliorations**. Il fonctionne sous Windows et sous **Linux/Wine**.

Version actuelle : **v0.2.2**.

---

## Téléchargements

[Télécharger fo2plus sur ModDB](https://www.moddb.com/mods/fo2plus)

---

## Table des matières

1. [Installation](#1-installation)
1. [Multijoueur LAN avec IA](#2-multijoueur-lan-avec-ia)
1. [Tournois](#3-tournois)
1. [Hiver et Noël](#4-hiver-et-noël)
1. [Écran partagé et manette](#5-écran-partagé-et-manette)
1. [Conduite et voitures](#6-conduite-et-voitures)
1. [IA des adversaires](#7-ia-des-adversaires)
1. [Graphismes et performances](#8-graphismes-et-performances)
1. [Options de `fo2plus.ini`](#9-options-de-fo2plusini)
1. [Ports et pare-feu (LAN)](#10-ports-et-pare-feu-lan)
1. [Désinstaller et signaler un bug](#11-désinstaller-et-signaler-un-bug)
1. [Crédits](#12-crédits)

---

## 1. Installation

Fonctionne uniquement avec le **FlatOut 2 de GOG** (`setup_flatout_2_1.0_(26697).exe` v1.2).

1. Sauvegardez ces fichiers du dossier du jeu :
   - `FlatOut2.exe`
   - `patch`
1. Copiez **tous** les fichiers du zip dans le dossier du jeu (celui qui contient `FlatOut2.exe`) et écrasez-les quand c'est demandé.

| Fichier | Description |
|---|---|
| `FlatOut2.exe` | Exécutable original + chargement de `fo2plus.dll` |
| `fo2plus.dll` | Patchs du mod |
| `fo2plus.bfs` | Scripts et textures modifiés |
| `patch` | Liste des archives du jeu, avec `fo2plus.bfs` en dernier |
| `FlatOut2.db` | Base de données des voitures et réglages modifiée |
| `fo2plus.ini` | Options du mod |
| `gamepad.ini` / `padconfig.exe` | Configuration de la manette dans les menus et son assistant |
| `scenarios/fo2plus_winter.bfs` | Circuits d'hiver |
| `fo2plus_xmas.bfs` (à part, optionnel) | Météo de Noël : à copier dans `scenarios/` |

## 2. Multijoueur LAN avec IA

Avec fo2plus :

- **Pilotes IA en LAN** : l'hôte ajoute et retire des pilotes IA dans le salon ; l'IA court, marque des points au tournoi et apparaît dans le classement de tous les joueurs.
- **Commencer seul** : l'hôte peut lancer une partie LAN sans personne, seulement contre l'IA.
- **IA aussi dans les cascades** (*stunt*) : simulée de la même façon sur chaque machine, avec les mêmes scores partout.

Tous les joueurs ont besoin d'**exactement la même version** du mod : si `fo2plus.bfs` ne correspond pas, l'hôte ignore la connexion.

<span id="galeria-multi"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-lan-ai-1"><img src="/capturas/fo2plus/thumbs/lan-ai-1.jpg" alt="Salon LAN avec pilotes IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-2"><img src="/capturas/fo2plus/thumbs/lan-ai-2.jpg" alt="Course LAN contre l'IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-3"><img src="/capturas/fo2plus/thumbs/lan-ai-3.jpg" alt="Course LAN contre l'IA (2)" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-4"><img src="/capturas/fo2plus/thumbs/lan-ai-4.jpg" alt="Résultats de la course avec IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-5"><img src="/capturas/fo2plus/thumbs/lan-ai-5.jpg" alt="Spectateur d'un pilote IA" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-6"><img src="/capturas/fo2plus/thumbs/lan-ai-6.jpg" alt="Résultats finaux" loading="lazy"></a>
  <a href="#img-fo2-lan-ai-7"><img src="/capturas/fo2plus/thumbs/lan-ai-7.jpg" alt="Classement de la session avec IA" loading="lazy"></a>
  <a href="#img-fo2-lan-options-1"><img src="/capturas/fo2plus/thumbs/lan-options-1.jpg" alt="Options de la partie LAN" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-lan-ai-1"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-1.jpg" alt="Salon LAN avec pilotes IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-2"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-2.jpg" alt="Course LAN contre l'IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-3"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-3.jpg" alt="Course LAN contre l'IA (2)" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-4"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-4.jpg" alt="Résultats de la course avec IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-5"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-5.jpg" alt="Spectateur d'un pilote IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-6"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-6.jpg" alt="Résultats finaux" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-ai-7"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-ai-7.jpg" alt="Classement de la session avec IA" loading="lazy"></div>
<div class="lightbox" id="img-fo2-lan-options-1"><a href="#galeria-multi" class="cerrar">&times;</a><img src="/capturas/fo2plus/lan-options-1.jpg" alt="Options de la partie LAN" loading="lazy"></div>

## 3. Tournois

- **Coupes de la carrière en préréglages** de tournoi multijoueur.
- **« Remplir avec des courses aléatoires »** remplit jusqu'à 12 épreuves avec des courses et des épreuves spéciales, sans répéter de circuit, avec une météo aléatoire et de 4 à 6 tours.
- **Fin de tournoi** : classement final avec les vainqueurs.
- **Choix de la météo** dans le salon : Normal, Hiver, Noël ou Aléatoire pour chaque épreuve ou pour tout le tournoi.

<span id="galeria-torneo"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-tournament"><img src="/capturas/fo2plus/thumbs/tournament.jpg" alt="Créer un tournoi LAN" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset"><img src="/capturas/fo2plus/thumbs/tournament-preset.jpg" alt="Coupe «Street Finals» en préréglage" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-2"><img src="/capturas/fo2plus/thumbs/tournament-preset-2.jpg" alt="Préréglage cascades" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-3"><img src="/capturas/fo2plus/thumbs/tournament-preset-3.jpg" alt="Préréglage épreuves spéciales" loading="lazy"></a>
  <a href="#img-fo2-tournament-preset-4"><img src="/capturas/fo2plus/thumbs/tournament-preset-4.jpg" alt="Modifier la liste des épreuves" loading="lazy"></a>
  <a href="#img-fo2-tournament-5"><img src="/capturas/fo2plus/thumbs/tournament-5.jpg" alt="Liste des épreuves du tournoi" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-tournament"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament.jpg" alt="Créer un tournoi LAN" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset.jpg" alt="Coupe «Street Finals» en préréglage" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-2"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-2.jpg" alt="Préréglage cascades" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-3"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-3.jpg" alt="Préréglage épreuves spéciales" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-preset-4"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-preset-4.jpg" alt="Modifier la liste des épreuves" loading="lazy"></div>
<div class="lightbox" id="img-fo2-tournament-5"><a href="#galeria-torneo" class="cerrar">&times;</a><img src="/capturas/fo2plus/tournament-5.jpg" alt="Liste des épreuves du tournoi" loading="lazy"></div>

## 4. Hiver et Noël

### Hiver

- **46 circuits d'hiver**

<span id="galeria-invierno"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-invierno-1"><img src="/capturas/fo2plus/thumbs/invierno-1.jpg" alt="Départ dans la forêt enneigée" loading="lazy"></a>
  <a href="#img-fo2-invierno-2"><img src="/capturas/fo2plus/thumbs/invierno-2.jpg" alt="Route de montagne enneigée" loading="lazy"></a>
  <a href="#img-fo2-invierno-3"><img src="/capturas/fo2plus/thumbs/invierno-3.jpg" alt="Départ dans la campagne enneigée" loading="lazy"></a>
  <a href="#img-fo2-invierno-4"><img src="/capturas/fo2plus/thumbs/invierno-4.jpg" alt="Ferme enneigée" loading="lazy"></a>
  <a href="#img-fo2-invierno-5"><img src="/capturas/fo2plus/thumbs/invierno-5.jpg" alt="Barrières en bois dans la neige" loading="lazy"></a>
  <a href="#img-fo2-invierno-6"><img src="/capturas/fo2plus/thumbs/invierno-6.jpg" alt="Village enneigé" loading="lazy"></a>
  <a href="#img-fo2-invierno-7"><img src="/capturas/fo2plus/thumbs/invierno-7.jpg" alt="Ville du désert sous la neige" loading="lazy"></a>
  <a href="#img-fo2-invierno-8"><img src="/capturas/fo2plus/thumbs/invierno-8.jpg" alt="Rues enneigées de la ville" loading="lazy"></a>
  <a href="#img-fo2-invierno-9"><img src="/capturas/fo2plus/thumbs/invierno-9.jpg" alt="Ville sous la neige qui tombe" loading="lazy"></a>
  <a href="#img-fo2-invierno-10"><img src="/capturas/fo2plus/thumbs/invierno-10.jpg" alt="Pont enneigé" loading="lazy"></a>
  <a href="#img-fo2-invierno-11"><img src="/capturas/fo2plus/thumbs/invierno-11.jpg" alt="Désert enneigé avec des rivaux" loading="lazy"></a>
  <a href="#img-fo2-invierno-12"><img src="/capturas/fo2plus/thumbs/invierno-12.jpg" alt="Route du désert enneigée" loading="lazy"></a>
  <a href="#img-fo2-invierno-13"><img src="/capturas/fo2plus/thumbs/invierno-13.jpg" alt="Circuit enneigé" loading="lazy"></a>
  <a href="#img-fo2-invierno-14"><img src="/capturas/fo2plus/thumbs/invierno-14.jpg" alt="Choc sous nitro dans la neige" loading="lazy"></a>
  <a href="#img-fo2-invierno-15"><img src="/capturas/fo2plus/thumbs/invierno-15.jpg" alt="Derby dans un stade enneigé" loading="lazy"></a>
  <a href="#img-fo2-invierno-16"><img src="/capturas/fo2plus/thumbs/invierno-16.jpg" alt="Derby enneigé : collision" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-invierno-1"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-1.jpg" alt="Départ dans la forêt enneigée" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-2"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-2.jpg" alt="Route de montagne enneigée" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-3"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-3.jpg" alt="Départ dans la campagne enneigée" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-4"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-4.jpg" alt="Ferme enneigée" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-5"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-5.jpg" alt="Barrières en bois dans la neige" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-6"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-6.jpg" alt="Village enneigé" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-7"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-7.jpg" alt="Ville du désert sous la neige" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-8"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-8.jpg" alt="Rues enneigées de la ville" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-9"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-9.jpg" alt="Ville sous la neige qui tombe" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-10"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-10.jpg" alt="Pont enneigé" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-11"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-11.jpg" alt="Désert enneigé avec des rivaux" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-12"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-12.jpg" alt="Route du désert enneigée" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-13"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-13.jpg" alt="Circuit enneigé" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-14"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-14.jpg" alt="Choc sous nitro dans la neige" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-15"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-15.jpg" alt="Derby dans un stade enneigé" loading="lazy"></div>
<div class="lightbox" id="img-fo2-invierno-16"><a href="#galeria-invierno" class="cerrar">&times;</a><img src="/capturas/fo2plus/invierno-16.jpg" alt="Derby enneigé : collision" loading="lazy"></div>

### Noël (optionnel)

S'active en copiant `fo2plus_xmas.bfs` dans `scenarios/` (nécessite l'hiver).

- **46 circuits de Noël**
- **Sons de Noël**
- **Musique de Noël**

<span id="galeria-navidad"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-navidad-1"><img src="/capturas/fo2plus/thumbs/navidad-1.jpg" alt="Départ de nuit avec des lumières le long de la ligne droite" loading="lazy"></a>
  <a href="#img-fo2-navidad-2"><img src="/capturas/fo2plus/thumbs/navidad-2.jpg" alt="Circuit enneigé de nuit" loading="lazy"></a>
  <a href="#img-fo2-navidad-3"><img src="/capturas/fo2plus/thumbs/navidad-3.jpg" alt="Départ dans la forêt enneigée" loading="lazy"></a>
  <a href="#img-fo2-navidad-4"><img src="/capturas/fo2plus/thumbs/navidad-4.jpg" alt="Lumières de Noël au bord de la piste" loading="lazy"></a>
  <a href="#img-fo2-navidad-5"><img src="/capturas/fo2plus/thumbs/navidad-5.jpg" alt="Chevrons lumineux dans un virage" loading="lazy"></a>
  <a href="#img-fo2-navidad-6"><img src="/capturas/fo2plus/thumbs/navidad-6.jpg" alt="Forêt enneigée de nuit" loading="lazy"></a>
  <a href="#img-fo2-navidad-7"><img src="/capturas/fo2plus/thumbs/navidad-7.jpg" alt="Route de montagne enneigée" loading="lazy"></a>
  <a href="#img-fo2-navidad-8"><img src="/capturas/fo2plus/thumbs/navidad-8.jpg" alt="Panneau «Happy New Year»" loading="lazy"></a>
  <a href="#img-fo2-navidad-9"><img src="/capturas/fo2plus/thumbs/navidad-9.jpg" alt="Rivaux dans la forêt de nuit" loading="lazy"></a>
  <a href="#img-fo2-navidad-10"><img src="/capturas/fo2plus/thumbs/navidad-10.jpg" alt="Accident dans la forêt enneigée" loading="lazy"></a>
  <a href="#img-fo2-navidad-11"><img src="/capturas/fo2plus/thumbs/navidad-11.jpg" alt="Panneaux de Noël dans la forêt" loading="lazy"></a>
  <a href="#img-fo2-navidad-12"><img src="/capturas/fo2plus/thumbs/navidad-12.jpg" alt="Circuit ovale de nuit" loading="lazy"></a>
  <a href="#img-fo2-navidad-13"><img src="/capturas/fo2plus/thumbs/navidad-13.jpg" alt="Guirlandes lumineuses sur les toits" loading="lazy"></a>
  <a href="#img-fo2-navidad-14"><img src="/capturas/fo2plus/thumbs/navidad-14.jpg" alt="Stade avec panneaux de Noël" loading="lazy"></a>
  <a href="#img-fo2-navidad-15"><img src="/capturas/fo2plus/thumbs/navidad-15.jpg" alt="Stade enneigé avec guirlandes" loading="lazy"></a>
  <a href="#img-fo2-navidad-16"><img src="/capturas/fo2plus/thumbs/navidad-16.jpg" alt="Derby de nuit dans la neige" loading="lazy"></a>
  <a href="#img-fo2-navidad-17"><img src="/capturas/fo2plus/thumbs/navidad-17.jpg" alt="Derby de nuit : collision" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-navidad-1"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-1.jpg" alt="Départ de nuit avec des lumières le long de la ligne droite" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-2"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-2.jpg" alt="Circuit enneigé de nuit" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-3"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-3.jpg" alt="Départ dans la forêt enneigée" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-4"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-4.jpg" alt="Lumières de Noël au bord de la piste" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-5"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-5.jpg" alt="Chevrons lumineux dans un virage" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-6"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-6.jpg" alt="Forêt enneigée de nuit" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-7"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-7.jpg" alt="Route de montagne enneigée" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-8"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-8.jpg" alt="Panneau «Happy New Year»" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-9"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-9.jpg" alt="Rivaux dans la forêt de nuit" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-10"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-10.jpg" alt="Accident dans la forêt enneigée" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-11"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-11.jpg" alt="Panneaux de Noël dans la forêt" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-12"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-12.jpg" alt="Circuit ovale de nuit" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-13"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-13.jpg" alt="Guirlandes lumineuses sur les toits" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-14"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-14.jpg" alt="Stade avec panneaux de Noël" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-15"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-15.jpg" alt="Stade enneigé avec guirlandes" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-16"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-16.jpg" alt="Derby de nuit dans la neige" loading="lazy"></div>
<div class="lightbox" id="img-fo2-navidad-17"><a href="#galeria-navidad" class="cerrar">&times;</a><img src="/capturas/fo2plus/navidad-17.jpg" alt="Derby de nuit : collision" loading="lazy"></div>

## 5. Écran partagé et manette

- **Écran partagé**

<span id="galeria-split"></span>

<div class="galeria" markdown="0">
  <a href="#img-fo2-sp-1"><img src="/capturas/fo2plus/thumbs/sp-1.jpg" alt="Menu écran partagé : joueurs et voitures" loading="lazy"></a>
  <a href="#img-fo2-sp-2"><img src="/capturas/fo2plus/thumbs/sp-2.jpg" alt="Choix de la manette : clavier" loading="lazy"></a>
  <a href="#img-fo2-sp-3"><img src="/capturas/fo2plus/thumbs/sp-3.jpg" alt="Choix de la manette : gamepad" loading="lazy"></a>
  <a href="#img-fo2-sp-4"><img src="/capturas/fo2plus/thumbs/sp-4.jpg" alt="Menu pause en écran partagé" loading="lazy"></a>
  <a href="#img-fo2-sp-5"><img src="/capturas/fo2plus/thumbs/sp-5.jpg" alt="Course en écran partagé" loading="lazy"></a>
  <a href="#img-fo2-sp-6"><img src="/capturas/fo2plus/thumbs/sp-6.jpg" alt="Course en écran partagé (2)" loading="lazy"></a>
</div>

<div class="lightbox" id="img-fo2-sp-1"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-1.jpg" alt="Menu écran partagé : joueurs et voitures" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-2"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-2.jpg" alt="Choix de la manette : clavier" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-3"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-3.jpg" alt="Choix de la manette : gamepad" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-4"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-4.jpg" alt="Menu pause en écran partagé" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-5"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-5.jpg" alt="Course en écran partagé" loading="lazy"></div>
<div class="lightbox" id="img-fo2-sp-6"><a href="#galeria-split" class="cerrar">&times;</a><img src="/capturas/fo2plus/sp-6.jpg" alt="Course en écran partagé (2)" loading="lazy"></div>

### Configurer la manette (`padconfig.exe`)

La manette dans les menus est désactivée par défaut (`remap = 0`) et la configuration par défaut correspond à une manette Xbox. Si vos boutons ne correspondent pas :

1. Lancez `padconfig.exe` depuis le dossier du jeu (à côté de `FlatOut2.exe`).
1. Cliquez sur **Start** et appuyez sur chaque commande demandée. **Skip** en laisse une sans assignation ; **Redo selected** (ou un double clic) la refait et **Clear selected** l'efface.
1. Vérifiez le résultat en direct sous **Mapped:**.
1. Cliquez sur **Save** : la configuration est enregistrée dans `gamepad.ini` pour toutes les manettes ou seulement pour le joystick 1 ou 2. Si la case est cochée, `remap = 1` est aussi activé dans `fo2plus.ini`.
1. Relancez le jeu.
1. Dans le jeu, allez dans **Options > Commandes** et remplacez **Clavier** par **Manette**. Si vous le souhaitez, vous pouvez aussi y modifier les commandes de la manette.

## 6. Conduite et voitures

- Conduite améliorée du School Bus, du Truck, de la Ventura, de la Chili Pepper, de la Speedshifter, de la Terrator, de la Speedevil, de la Bullet GT et de la Road King

## 7. IA des adversaires

- **IA difficile** dans toutes les courses

## 8. Graphismes et performances

- **Sans la teinte sépia** du filtre de couleur.
- **Distance d'affichage accrue**
- Plus de mémoire allouée à Lua

## 9. Options de `fo2plus.ini`

| Section | Option | Par défaut | Effet |
|---|---|---|---|
| `[gamepad]` | `remap` | 0 | Manette dans les menus selon `gamepad.ini` |
| `[video]` | `frame_pacing` | 0 | Répartit les pas de physique également entre les images |
| `[video]` | `vsync` | 1 | Synchronisation verticale |
| `[video]` | `grass_dist` | 150 | Distance de l'herbe, % de l'original (50–1000) |
| `[video]` | `tree_dist` | 150 | Distance du modèle 3D des arbres, % (50–1000) |
| `[video]` | `dyn_lod` | 200 | Distance du modèle détaillé des objets, % (50–1000) |
| `[video]` | `snowfall` | 100 | Neige qui tombe, % (0–200 ; 0 = désactivée) |
| `[video]` | `fog` | 1 | Brouillard d'hiver : 0 non, 1 Direct3D, 2 par couches |
| `[video]` | `xmas_lights` | 100 | Luminosité des lumières de Noël, % (0–200) |
| `[sound]` | `xmas_music` | 0 | Musique de Noël (s'active seule avec la météo de Noël) |
| `[debug]` | `crash_log` | 0 | Écrit `fo2plus_crash.log` en cas de plantage |

## 10. Ports et pare-feu (LAN)

Le jeu utilise les ports UDP **23756** (partie) et **23757** (recherche LAN). La réponse de l'hôte arrive en broadcast, il faut donc ouvrir les ports sur **toutes** les machines :

- **Windows :** autorisez `FlatOut2.exe` dans le pare-feu Windows Defender pour le réseau **privé**.
- **Linux (ufw) :** `sudo ufw allow from 192.168.1.0/24 to any port 23756:23767 proto udp` (remplacez `192.168.1.0/24` par votre réseau local).

Pour deux copies du jeu sur une machine, donnez d'autres ports à la seconde dans `Savegame/options.cfg` (par exemple `Port=23766`, `BroadcastPort=23767`). Si la partie n'apparaît pas dans la liste, rejoignez-la par IP avec `-lan -join=IP_HOTE:23756`.

## 11. Désinstaller et signaler un bug

**Désinstaller :** restaurez `FlatOut2.exe` et `patch` depuis votre sauvegarde et supprimez `fo2plus.dll`, `fo2plus.bfs`, `FlatOut2.db` et `padconfig.exe`.

**Bugs :** mettez `crash_log = 1` dans `fo2plus.ini` (section `[debug]`). Le jeu écrit ce qui s'est passé dans `fo2plus_crash.log` ; s'il se fige, appuyez sur **Ctrl+F12** avant de le fermer.

## 12. Crédits

*FlatOut 2* appartient à Bugbear Entertainment / Empire Interactive. Musique de Noël, volume ajusté et convertie en OGG (`LICENSE-xmas-music.txt` liste chaque piste avec son auteur et sa licence) :

- Musique de Kevin MacLeod ([incompetech.com](https://incompetech.com)), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Sons de [Free Sounds Library](https://www.freesoundslibrary.com), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) et, pour deux pistes, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
- Enregistrements de l'United States Air Force Band et autres fichiers de [Wikimedia Commons](https://commons.wikimedia.org), domaine public ou CC0.
- Musique de [Pixabay](https://pixabay.com) (Pixabay Content License).
