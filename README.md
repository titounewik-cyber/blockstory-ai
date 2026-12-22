# BLOCKSTORY AI — Studio 1.0

Version statique conçue pour GitHub Pages. Fichiers :
- `index.html` : structure de l'application.
- `style.css` : apparence responsive.
- `script.js` : modes direct/guidé, gestion du casting, génération de scénario locale, traduction FR/EN, copie, téléchargement et sauvegarde locale.
- `README.md` : ce document.

## Installation sur GitHub Pages
1. Ouvre le dépôt `blockstory-ai`.
2. Remplace le contenu des fichiers `index.html`, `style.css` et `script.js` par les fichiers de cette archive.
3. Tu peux aussi remplacer `README.md`.
4. Enregistre chaque fichier sur la branche publiée par GitHub Pages (généralement `main`, dossier `/root`).
5. Attends la publication, puis recharge le site.

## Limites honnêtes de cette version
Cette version génère un scénario structuré à partir de modèles locaux dans le navigateur. Elle ne contacte pas de modèle d'IA, ne crée pas de vidéo et ne fournit pas de vrais comptes utilisateurs. La sauvegarde utilise le stockage local du navigateur et reste sur cet appareil. Pour ajouter une vraie IA et des comptes, il faudra ensuite un backend sécurisé et un fournisseur de service. Ne place jamais de clé API secrète dans `script.js`.

Aucune dépendance JavaScript n'est nécessaire. Google Fonts est chargé en ligne ; les polices système prennent le relais si le réseau est indisponible.
