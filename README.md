# Task & Project Management Frontend

React single-page app for the Laravel API, with Django handling overdue-task
rules.

## Local setup

```powershell
npm ci
copy .env.example .env
npm run dev
```

By default, Vite uses the local Laravel API at
`http://127.0.0.1:8000/api` and Django service at
`http://127.0.0.1:8001/api/django`. Open the URL printed by Vite, normally
`http://localhost:5173`.

## Render deployment

Create a Render Static Site from this repository and use its `render.yaml`
Blueprint. Set `VITE_LARAVEL_API_URL` and `VITE_DJANGO_API_URL` to the deployed
API URLs, including `/api` and `/api/django` respectively. These values are
embedded at build time. Add the final Render site origin to both backend
services' `CORS_ALLOWED_ORIGINS` values, then redeploy the frontend.
