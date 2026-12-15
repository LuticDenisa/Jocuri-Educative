# Jocurile clasei

Portal simplu pentru găzduirea mai multor jocuri educative pe GitHub Pages.

## Structură

```text
.
├── index.html          # Pagina principală cu lista jocurilor
├── README.md
├── gradina-buburuzelor/ # Jocul de adunări și scăderi
    ├── index.html
    ├── style.css
    ├── game.js
    ├── README.md
    └── assets/
        └── meadow.png
└── vanatoarea-sunetelor/ # Jocul pentru toate literele alfabetului
    ├── index.html
    ├── style.css
    ├── game.js
    ├── catalog.js
    ├── README.md
    └── assets/
        ├── phonics-1.png
        ├── phonics-2.png
        ├── phonics-3.png
        ├── phonics-4.png
        └── phonics-5.png
```

## Publicare pe GitHub Pages

În repository-ul GitHub, deschide **Settings → Pages**. Alege **Deploy from a branch**, ramura `main` și folderul `/ (root)`, apoi salvează. Pagina principală va fi la `https://UTILIZATOR.github.io/REPO/`, iar jocul la `https://UTILIZATOR.github.io/REPO/gradina-buburuzelor/`.

Jocul de română va fi la `https://UTILIZATOR.github.io/REPO/vanatoarea-sunetelor/`.

## Adăugarea unui joc

1. Creează un folder nou lângă jocurile existente, de exemplu `memorie/`.
2. Pune fișierul jocului în acel folder, cu numele `index.html`.
3. Adaugă un card către `./memorie/` în secțiunea `games` din pagina principală `index.html`.
