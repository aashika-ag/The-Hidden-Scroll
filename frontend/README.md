
# The Hidden Scroll — Shinobi Tales

A Japanese-inspired hackathon platform designed to manage project submissions, team collaboration, judging, evaluations and results.

## Project Overview

The Hidden Scroll provides three role-based portals:

- **Participant:** Manage teams, submit projects and track submissions.
- **Judge:** View assigned submissions, evaluate projects and provide feedback.
- **Admin:** Manage users, submissions, judge assignments, evaluation criteria and results.

## Technology Stack

### Frontend
- React
- Vite
- React Router
- Framer Motion
- Lucide React
- CSS

### Backend
- Spring Boot
- PostgreSQL

## Repository Structure

```text
The-Hidden-Scroll/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── animations/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   └── utils/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Java JDK
- PostgreSQL

### Frontend Setup

1. Open a terminal.
2. Navigate to the frontend directory:

```bash
cd frontend
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal.

### Frontend Production Build

```bash
npm run build
```

### Backend Setup

The backend is maintained separately. Follow the backend setup instructions and database configuration provided by the backend team.

## Backend connection

Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to the backend API base URL. Authentication uses these endpoints:

| Method | Endpoint | Request / response |
|---|---|---|
| `POST` | `/auth/login` | `{ email, password }` / `{ accessToken, user }` |
| `POST` | `/auth/register` | `{ name, email, password }` / `{ accessToken, user }` |
| `GET` | `/auth/me` | Bearer token / signed-in user |
| `POST` | `/auth/logout` | Bearer token / `204` |

The access token is held in session storage and sent as a Bearer token. The frontend does not create demo accounts or seed sample project records. Participant, judge, and admin records currently use browser storage as a temporary persistence layer and need to be connected to backend endpoints.

## Design Direction

The interface follows the hidden-scrollz reference: charcoal surfaces, parchment details, crimson actions, muted gold accents, Japanese serif headings, and scroll-inspired interactions.

## Current Development Status

The frontend prototype includes role-based navigation, authentication screens, participant workflows, judge evaluation screens and administration screens.

Authentication is API-backed. Participant, judge, and admin records are not seeded and currently persist in browser storage pending backend endpoint integration.

## Team

Developed as part of the Shinobi Tales hackathon project.
