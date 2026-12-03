# Automatisations

Exports JSON des workflows n8n (menu ⋯ > Download dans n8n).

Avant chaque commit, vérifier qu'aucun export ne contient de clé ou de jeton : les identifiants restent dans n8n (Credentials).

| Fichier | Séance | Rôle |
|---|---|---|
| `W1-supervision.json` | 3 | Vérifie que le site Netlify répond |
| `W2-contact-sans-ia.json` | 3 | Tri déterministe des demandes de contact |
| `W3-contact-llm.json` | 3 | Tri des demandes par un LLM, sortie validée par code |
| `W4-agent-projet.json` | 3 | Agent assistant de projet |
| `S1-issues.json` à `S6-notes-de-version.json` | 4 | Suivi du projet (GitHub, Netlify, Notion) |
