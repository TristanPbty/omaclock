# Omaclock

Horloge web style **Tokyo Night / Omarchy** — horloge, chronomètre et minuteur dans une interface façon fenêtre.

<p>
  <a href="#aperçu"><img alt="Aperçu" src="https://img.shields.io/badge/Aper%C3%A7u-screenshots-7aa2f7?style=for-the-badge"></a>
  <a href="#lancer-en-local"><img alt="Lancer en local" src="https://img.shields.io/badge/Lancer-en%20local-9ece6a?style=for-the-badge"></a>
  <a href="#fonctionnalit%C3%A9s"><img alt="Fonctionnalités" src="https://img.shields.io/badge/Fonctionnalit%C3%A9s-features-e0af68?style=for-the-badge"></a>
</p>

## Aperçu

| Horloge | Chronomètre |
|---|---|
| ![Horloge](screenshots/clock.png) | ![Chronomètre](screenshots/stopwatch.png) |

| Minuteur | Sommaire |
|---|---|
| ![Minuteur](screenshots/timer.png) | ![Sommaire](screenshots/overview.png) |

## Fonctionnalités

- **Horloge** : heure locale en direct, date, fuseau horaire, numéro de semaine.
- **Chronomètre** : démarrer / pause / reprendre / tour / réinitialiser.
- **Minuteur** : préréglages rapides (1, 5, 10, 25 min), démarrer / pause / reset.
- **Sommaire** : vue d’ensemble des pages côte à côte.
- **Thèmes Omarchy** : sélecteur de thèmes (palette + fond d’écran).
- **Langue auto** : FR / EN selon la langue du navigateur.
- **Style** : fond wallpaper Omarchy, fenêtre façon terminal Hyprland (pop-in), palette Tokyo Night.

## Lancer en local

Aucune dépendance / aucun build.

```bash
# option 1 : ouvrir directement
xdg-open index.html

# option 2 : serveur local
python3 -m http.server 8765
# puis ouvrir http://127.0.0.1:8765
```

## Structure

```text
.
├── index.html
├── style.css
├── script.js
├── screenshots/
└── assets/
    ├── bg.webp
    ├── omarchy.png
    ├── themes.json
    ├── themes.js
    └── backgrounds/
```

## Notes

- Projet statique (HTML/CSS/JS).
- Les fonds/palettes proviennent des thèmes Omarchy.
