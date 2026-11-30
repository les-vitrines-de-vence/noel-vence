# Statistiques Noël 2026 — prototype isolé

Worker séparé, base D1 liée sous DB, secret ADMIN_TOKEN à définir dans Cloudflare (jamais dans GitHub). Exécuter schema.sql dans D1. GET /health, POST /event, GET /stats avec Authorization Bearer. Aucun identifiant visiteur ni IP stocké par ce code. Compteurs de consultations, pas de visiteurs uniques; événements publics falsifiables, prévoir limitation de débit. Ne pas activer les builds ni modifier docs avant validation réelle. Le calendrier n'est pas encore raccordé.
