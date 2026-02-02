# Gestion Étudiants API

API REST pour la gestion d'un système scolaire (étudiants, cours, inscriptions).

## Prérequis

- Node.js 18+
- PostgreSQL

## Installation

```bash
npm install
```

## Configuration

Copier `.env.example` vers `.env` et configurer les variables :

```bash
cp .env.example .env
```

Variables à configurer :
- `DB_HOST` : hôte PostgreSQL (défaut: localhost)
- `DB_PORT` : port PostgreSQL (défaut: 5432)
- `DB_NAME` : nom de la base de données
- `DB_USER` : utilisateur PostgreSQL
- `DB_PASSWORD` : mot de passe PostgreSQL
- `PORT` : port de l'API (défaut: 3000)

## Base de données

Créer la base de données PostgreSQL :

```bash
psql -U postgres -f database/init.sql
```

Ou laisser Sequelize créer les tables automatiquement au démarrage.

## Démarrage

```bash
# Développement
npm run dev

# Production
npm run build
npm start
```

## Endpoints

### Étudiants (`/api/etudiants`)

| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/etudiants` | Liste tous les étudiants |
| GET | `/api/etudiants/:id` | Récupère un étudiant |
| POST | `/api/etudiants` | Crée un étudiant |
| PUT | `/api/etudiants/:id` | Met à jour un étudiant |
| DELETE | `/api/etudiants/:id` | Supprime un étudiant |

### Cours (`/api/cours`)

| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/cours` | Liste tous les cours |
| GET | `/api/cours?available=true` | Cours avec places disponibles |
| GET | `/api/cours/:id` | Récupère un cours |
| POST | `/api/cours` | Crée un cours |
| PUT | `/api/cours/:id` | Met à jour un cours |
| DELETE | `/api/cours/:id` | Supprime un cours |

### Inscriptions (`/api/inscriptions`)

| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/inscriptions` | Liste toutes les inscriptions |
| GET | `/api/inscriptions?etudiantId=1` | Inscriptions d'un étudiant |
| GET | `/api/inscriptions/:id` | Récupère une inscription |
| POST | `/api/inscriptions` | Crée une inscription |
| PUT | `/api/inscriptions/:id` | Met à jour une inscription |
| DELETE | `/api/inscriptions/:id` | Supprime une inscription |

## Exemples de requêtes

### Créer un étudiant

```json
POST /api/etudiants
{
    "firstName": "Jean",
    "lastName": "Dupont",
    "email": "jean.dupont@email.com",
    "dateOfBirth": "2000-01-15",
    "etudiantNumber": "ETU001"
}
```

### Créer un cours

```json
POST /api/cours
{
    "code": "MATH101",
    "name": "Mathématiques",
    "description": "Cours de mathématiques niveau 1",
    "credits": 6,
    "maxEtudiants": 30
}
```

### Créer une inscription

```json
POST /api/inscriptions
{
    "dateInscription": "2024-09-01",
    "etudiantId": 1,
    "coursId": 1
}
```

### Mettre à jour une note

```json
PUT /api/inscriptions/1
{
    "note": 15.5
}
```
