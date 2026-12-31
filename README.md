# Movie List Application

A React frontend displaying movies from a Flask backend. Includes four GitHub Actions workflows.

## Local setup

Requires Python 3.11+ and Node.js 22+.

Backend (terminal 1):
```bash
cd backend
python -m venv .venv
# activate: Windows .venv\Scripts\activate; macOS/Linux source .venv/bin/activate
pip install -r requirements-dev.txt
python app.py
```
Visit http://localhost:5000/api/movies

Frontend (terminal 2):
```bash
cd frontend
npm ci
npm run dev
```
Visit http://localhost:5173

## Checks
```bash
cd backend && ruff check . && pytest -q && python -m compileall -q .
cd frontend && npm run lint && npm test && npm run build
```

## Deploy backend on Render
1. Push this repo to GitHub. Create a Render **Web Service** from the repo.
2. Root directory: `backend`; build command: `pip install -r requirements.txt`; start command: `gunicorn app:app --bind 0.0.0.0:$PORT`.
3. Set environment variable `FRONTEND_ORIGIN` to your actual Vercel site origin (no trailing slash).
4. Disable Render auto-deploy so deployment is controlled by GitHub Actions. Create a deploy hook and save it as GitHub Actions secret `RENDER_DEPLOY_HOOK_URL`.
5. Note backend URL; verify `/api/movies` returns JSON.

## Deploy frontend on Vercel
1. Create a Vercel project linked to the repository, root directory `frontend`, framework Vite. Disable automatic Git deployments if using the GitHub Actions CD pipeline.
2. Set `VITE_API_URL` in GitHub repository **Actions variables** to the Render base URL (no `/api/movies`, no trailing slash). This is public build-time configuration, not a secret.
3. Set GitHub Actions secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` from your Vercel account/project.
4. The workflow uses a Vercel source deployment. Set `VITE_API_URL` in Vercel's Production environment settings too, so Vercel's build points to the deployed backend. The workflow uses Vercel project IDs and token as secrets.

## GitHub Actions
- Backend CI: Ruff, pytest, Python compile check.
- Backend CD: Render deploy hook after successful Backend CI on main.
- Frontend CI: ESLint, Vitest, Vite build.
- Frontend CD: deploy to Vercel after successful Frontend CI on main.

The frontend CD workflow deploys source using Vercel CLI. Ensure the Vercel project root directory is `frontend`, and configure the Vercel production environment variable `VITE_API_URL`.

## Submission evidence
- GitHub repository: TODO
- Frontend URL: TODO
- Backend movies URL: TODO
- Screenshots of 4 passing workflows and both movie lists: TODO

Do not claim success until all four workflows and both deployed URLs have been checked.
