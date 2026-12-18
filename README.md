# Omaclock

<p>
  <b>Horloge web style Tokyo Night / Omarchy.</b><br>
  Horloge, chronomètre et minuteur dans une interface façon fenêtre.
</p>

<p>
  <a href="https://github.com/TristanPbty/omaclock"><img src="https://img.shields.io/badge/Omarchy-Omaclock-7aa2f7?style=for-the-badge&labelColor=1a1b26&logo=clockify&logoColor=7aa2f7" alt="Omaclock"></a>
  <a href="https://sites.arthurp.fr/omaclock/"><img src="https://img.shields.io/badge/Site-en_ligne-449dab?style=for-the-badge&labelColor=1a1b26" alt="Site en ligne"></a>
  <a href="#-lancer-en-local"><img src="https://img.shields.io/badge/Lancer-en_local-9ece6a?style=for-the-badge&labelColor=1a1b26" alt="Lancer en local"></a>
  <a href="#-th%C3%A8mes"><img src="https://img.shields.io/badge/Voir-les_th%C3%A8mes-e0af68?style=for-the-badge&labelColor=1a1b26" alt="Thèmes"></a>
  <a href="#-fonctionnalit%C3%A9s"><img src="https://img.shields.io/badge/Fonctionnalit%C3%A9s-ad8ee6?style=for-the-badge&labelColor=1a1b26" alt="Fonctionnalités"></a>
</p>

---

## Aperçu

| Horloge | Chronomètre |
|:---:|:---:|
| ![Horloge](screenshots/clock.png) | ![Chronomètre](screenshots/stopwatch.png) |

| Minuteur | Sommaire |
|:---:|:---:|
| ![Minuteur](screenshots/timer.png) | ![Sommaire](screenshots/overview.png) |

## 🎨 Thèmes

Le site inclut un sélecteur de thèmes Omarchy (palette + fond d’écran).

| Tokyo Night | Catppuccin | Gruvbox |
|:---:|:---:|:---:|
| ![Tokyo Night](screenshots/theme-tokyo-night.png) | ![Catppuccin](screenshots/theme-catppuccin.png) | ![Gruvbox](screenshots/theme-gruvbox.png) |

| Nord | Rose Pine | Matte Black |
|:---:|:---:|:---:|
| ![Nord](screenshots/theme-nord.png) | ![Rose Pine](screenshots/theme-rose-pine.png) | ![Matte Black](screenshots/theme-matte-black.png) |

## ✨ Fonctionnalités

- **Horloge** — heure locale en direct, date, fuseau horaire, numéro de semaine.
- **Chronomètre** — démarrer / pause / reprendre / tour / réinitialiser.
- **Minuteur** — préréglages rapides (1, 5, 10, 25 min), démarrer / pause / reset.
- **Sommaire** — vue d’ensemble des pages côte à côte.
- **Thèmes Omarchy** — sélecteur de thèmes (palette + fond d’écran).
- **Langue auto** — FR / EN selon la langue du navigateur.
- **Style** — fond wallpaper Omarchy, fenêtre façon terminal Hyprland (pop-in), palette Tokyo Night.

## ▶ Lancer en local

Aucune dépendance / aucun build.

```bash
# option 1 : ouvrir directement
xdg-open index.html

# option 2 : serveur local
python3 -m http.server 8765
# puis ouvrir http://127.0.0.1:8765
```

## 📁 Structure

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
- Astuce : `?theme=gruvbox` dans l’URL pour charger un thème directement.
