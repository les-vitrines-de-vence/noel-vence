# Gestion des contacts de l’annuaire 2026

Le fichier [docs/_data/annuaire_statuts.json](../docs/_data/annuaire_statuts.json) est le registre des statuts de publication. Il contient les 88 identifiants originaux, sans 73.

1. Connectez-vous au compte GitHub autorisé à écrire dans ce dépôt.
2. Ouvrez le fichier de statuts et cliquez sur le crayon.
3. Sur la ligne du commerce concerné, remplacez uniquement `"actif":true` par `"actif":false` (ou l'inverse pour réactiver).
4. Cliquez sur Commit changes et validez sur main.
5. Contrôlez que le déploiement GitHub Pages a réussi dans Actions, puis ouvrez le QR code concerné.

Le moteur Jekyll conditionne le contenu à la compilation. Une fiche inactive est retirée de la liste publique et remplacée par une page neutre. Son fichier VCF ne livre plus de carte de contact valide. Son adresse URL reste inchangée.

Les sources des fiches sont conservées dans docs/_includes/annuaire-2026 pour réactivation. Attention : le dépôt GitHub est public et son historique reste accessible. Cette fonction retire les coordonnées du site publié, mais ne constitue pas un effacement de données ni une révocation des contacts déjà enregistrés. Pour un effacement effectif, traiter séparément les sources, l'historique, les caches et copies. Le calendrier de Noël et la fiche fédération ne sont pas modifiés.

Ne pas changer les identifiants ni les noms de propriétés du registre. Toute modification des coordonnées doit être faite dans le fichier source correspondant, dans docs/_includes/annuaire-2026.
