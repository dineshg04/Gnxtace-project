## Gnxtace Assesment

Candidate Bug Report (Google Docs) :`https://docs.google.com/document/d/1I_3IS_WJ9YXkv1EibAzTcNaCFM_JiQjePFF69A3ZM_w/edit?usp=sharing`

This repository contains both the frontend (React/Vite) and the backend (Node.js/Express) for the IMDB Clone application.

## Directory Structure

- `client/` - Frontend application
- `src/` - Backend source code
- `config/` - Configuration files
- `database/` - Database seeds, migrations, and SQLite file
- `uploads/` - User-uploaded files

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm

### Installation & Running Locally

1. Clone the repository and navigate to the project root.
2. Copy `.env.example` to `.env`  and fill in your variables.
3. Install root and client dependencies:
   ```bash
   npm install
   cd client && npm install 
   ```
5. Set up the database schema and mock data:
   ```bash
   npx knex migrate:latest
   npm run seed
   ```
6. Run both the backend and frontend concurrently:
   ```bash
   npm run dev
   ```
   The frontend will start at `http://localhost:5173` and the backend at `http://localhost:3000`.

