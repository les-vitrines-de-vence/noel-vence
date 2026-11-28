# Calendrier de Noël 2026 – Les Vitrines de Vence

## Site officiel

- Site public : https://les-vitrines-de-vence.github.io/noel-vence/
- Page de contrôle des journées : https://les-vitrines-de-vence.github.io/noel-vence/controle.html
- Dépôt GitHub : `les-vitrines-de-vence/noel-vence`
- Publication GitHub Pages : branche `main`, dossier `/docs`

Ce projet est **distinct** du dépôt `noel-vence-btb` : ne pas modifier celui-ci pour intervenir sur le calendrier des commerçants.

## Fonctionnement actuel

- Du **1er au 24 décembre 2026** : offres des commerçants du jour.
- Le **25 décembre 2026** : visuel « Joyeux Noël », sans offre.
- L'état actuel du fichier des offres comprend **27 offres sur 24 journées** ; les 8, 11 et 18 décembre comportent deux offres.
- Avant le 1er décembre, le calendrier annonce le prochain lancement.
- Le même QR code public renvoie à la même adresse du calendrier tous les jours ; **ne pas changer cette adresse** pour éviter de rendre les QR codes imprimés inutilisables.
- Les contrôles des journées sont accessibles via `docs/controle.html`. Ils utilisent un cadre incorporé de l'application et permettent de sélectionner les dates sans modifier le jour réel des visiteurs.
- Les fichiers `docs/application.js` et `docs/style.css` contrôlent les écrans et la présentation. Les décorations et fonds réutilisés se trouvent dans `docs/assets/`.

## Fichiers essentiels

- `docs/index.html` : page d'entrée du site public ;
- `docs/application.js` : affichage, navigation, détection de date, chargement des annonces et page du 25 décembre ;
- `docs/style.css` : mise en page, responsive et style des offres ;
- `docs/offres-2026.json` : **source de vérité des offres du 1er au 24 décembre** ;
- `docs/controle.html` : prévisualisation par journée ;
- `docs/assets/` : images et éléments graphiques existants.

Les fichiers `docs/application-noel.js`, `docs/config.js` et `docs/adresses-boutiques.js` sont des éléments historiques non chargés par `docs/index.html` dans l'application actuelle. Ne pas les prendre pour la configuration active.

La version courante est publiée directement par GitHub Pages **sans compilation Node.js et sans serveur Cloudflare nécessaire**. Les anciennes instructions relatives à `src/`, `serveur/`, `tests/`, `vite.config.ts` et `package.json` sont obsolètes.

## Modifier une offre sans casser le calendrier

1. Ouvrir `docs/offres-2026.json` dans le dépôt.
2. Retrouver l'offre par sa date (`YYYY-MM-DD`) et son nom de commerce.
3. Corriger uniquement les champs concernés. Conserver le format JSON et les champs `date`, `commerce`, `offre` et `conditions`. Les champs `adresse`, `telephone`, `site` et `code` sont facultatifs.
4. Ne pas inventer une adresse ni une condition manquante. Les adresses absentes ne sont pas affichées.
5. Enregistrer sur `main`, puis attendre la réussite du déploiement GitHub Pages.
6. Vérifier le résultat dans `controle.html`, notamment les longues offres et les journées à deux annonces.

Les noms des commerces s'affichent en majuscules et centrés, avec une taille adaptée à leur longueur ; leur orthographe d'origine reste conservée dans le fichier de données. Les visuels ne doivent être modifiés qu'en cas de demande explicite.

## Contrôles avant diffusion

- Accueil et bouton « Voir les offres du jour ».
- Une journée à une annonce (par exemple le 2 décembre) et une journée à deux annonces (par exemple le 8 décembre).
- Lisibilité des enseignes, offres, conditions, adresses et boutons sur téléphone.
- Absence d'annonce commerciale sur le visuel du 25 décembre.
- Changement automatique de journée à minuit, heure de Paris.
- Actualisation et comportement hors connexion.
- Lien public et QR code depuis un véritable téléphone.

## Informations importantes

**La page de contrôle n'est pas privée.** Le dépôt GitHub Pages est public, de même que `docs/offres-2026.json`. Les annonces futures peuvent être consultées techniquement avant leur date, même si l'écran destiné au public n'affiche normalement que les offres du jour. Ne jamais y inscrire de secrets, de mots de passe ou de données privées.

Le programme récupère l'heure depuis l'en-tête `Date` renvoyé par GitHub Pages ; il ne dépend pas du réglage manuel de la date du téléphone pour choisir le jour normal.

Les durées de validité propres à chaque promotion sont celles du champ `conditions` ; certaines vont au-delà de la seule journée de publication. Les conditions affichées doivent être vérifiées auprès de l'établissement concerné.

Dernière actualisation de cette notice : **28 novembre 2026**.
