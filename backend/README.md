# OnTrade Backend

Offchain backend for storing workflows and user data.

## Setup

```bash
cd backend
npm install
npm start
```

Server runs on http://localhost:3001

## Endpoints

- POST /api/workflows/save - Save workflow with user data
- GET /api/workflows - Get all workflows
- GET /api/marketplace/strategies - Get marketplace strategies
- POST /api/marketplace/publish - Publish strategy to marketplace

## Data Storage

All data stored in `backend/data/`:
- workflows.json - User workflows
- users.json - User profiles and activity
- strategies.json - Marketplace strategies
