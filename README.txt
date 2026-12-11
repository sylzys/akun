Aki's English Adventure — PWA autonome

Déploiement GitHub Pages
1. Décompresser le ZIP.
2. Créer un dépôt GitHub public (par exemple aki-english-adventure).
3. Mettre tous les fichiers du ZIP à la racine du dépôt, sans dossier intermédiaire.
4. Settings > Pages > Build and deployment > Deploy from a branch > main > / (root) > Save.
5. Ouvrir l'adresse HTTPS indiquée dans Pages.

Installation
Android : Chrome > menu ⋮ > Installer l’application (ou Ajouter à l’écran d’accueil).
iOS/iPadOS : Safari > Partager > Sur l’écran d’accueil (activer Ouvrir comme app web si proposé).
Attendre le message japonais « ✓ オフラインでもあそべるよ！ » en bas de la page avant de couper Internet.
Les jeux et audios déjà intégrés sont disponibles hors ligne. La reconnaissance vocale optionnelle dépend du navigateur et peut nécessiter Internet.

Les données sont stockées localement par navigateur/origine. Pour migrer une progression depuis le fichier HTML local, exporter le JSON depuis les paramètres du fichier d’origine puis l’importer dans les paramètres de la PWA.
Les versions Aki et Tomo utilisent des clés de sauvegarde différentes.

Mise à jour : remplacer les fichiers modifiés ET sw.js par ceux d’une nouvelle version, avec un identifiant CACHE différent. Le navigateur télécharge alors la version suivante, qui apparaît à la prochaine ouverture/navigation après activation. Les données locales restent en place si l’origine et les clés de stockage ne changent pas.

Test local : python -m http.server 8000 dans le dossier, ouvrir http://localhost:8000/ . file:// ne permet pas d’installer la PWA.
