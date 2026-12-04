# Portfolio — Mohamed Amine Jaanane

Site personnel en ligne : **https://medaminejaanane21.github.io**

Étudiant en M1 MIAGE à l'Université Grenoble Alpes, en alternance chez DEF SYSTEMES.
Je cherche une alternance de 12 mois pour mon M2, dès septembre 2027.

## Contenu

- Expérience professionnelle et formation
- Projets en ligne, avec démo et code : CyberCommandes, Wydad AC, M3alem.ma, Cabinet Infirmier
- CV et calendrier de l'alternance à télécharger
- Site en français et en anglais

## Technique

Site statique en HTML, CSS et JavaScript (modules ES), sans framework ni étape de build.
Hébergé sur GitHub Pages.

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page |
| `css/style.css` | Mise en page et thème |
| `js/content.js` | Tous les textes (FR / EN), l'expérience et les projets |
| `js/main.js` | Affichage, recherche et filtre des projets, changement de langue |

Pour ajouter un projet ou une expérience, il suffit de modifier `js/content.js`.

### Lancer en local

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Polices : Archivo et IBM Plex Sans, sous licence SIL Open Font License (voir `fonts/`).
