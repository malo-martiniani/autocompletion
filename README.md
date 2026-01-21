# Autocomplétion Jeux Vidéo

Projet de démonstration d'une barre de recherche avec autocomplétion en React + Node/Express + MySQL.

## Fonctionnalités

- Recherche en temps réel dans une base de 30 jeux vidéo
- Résultats divisés en deux groupes :
  1. Jeux dont le titre **commence** par la recherche
  2. Jeux dont le titre **contient** la recherche
- Séparateur visuel entre les deux groupes

## Stack technique

- **Frontend** : React 19 + Vite
- **Backend** : Node.js + Express
- **Base de données** : MySQL

## Installation

1. Importer `autocompletion.sql` dans MySQL (via phpMyAdmin ou MySQL Workbench)
2. Copier `.env.example` vers `.env` et renseigner les identifiants MySQL
3. Installer les dépendances :

```bash
npm install
```

4. Lancer le serveur API :

```bash
npm run server
```

5. Lancer le frontend (dans un autre terminal) :

```bash
npm run dev
```

6. Ouvrir <http://localhost:5173>

## Structure du projet

```text
├── autocompletion.sql   # Script de création de la DB
├── server.js            # API Express
├── src/
│   ├── App.jsx          # Composant principal (barre de recherche)
│   ├── App.css          # Styles du composant
│   ├── main.jsx         # Point d'entrée React
│   └── index.css        # Styles globaux
├── .env.example         # Variables d'environnement (modèle)
└── vite.config.js       # Configuration Vite (proxy API)
```
