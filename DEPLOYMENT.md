# Ado-Di AI Study Mentor Deployment Guide

## 1. Backend (FastAPI) on Render
1. Create a [Render](https://render.com) account.
2. New -> Web Service.
3. Connect your GitHub repository.
4. Settings:
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install -r backend/requirements.txt`
   - **Start Command**: `uvicorn backend.app.main:app --host 0.0.0.0 --port $PORT`
5. **Environment Variables**:
   - `DATABASE_URL`: Add your MongoDB/PostgreSQL URI.

## 2. Frontend (React) on Vercel
1. Push your code to GitHub.
2. Go to [Vercel](https://vercel.com).
3. Import your project.
4. Define **Root Directory** as `frontend/`.
5. **Environment Variables**:
   - `REACT_APP_API_URL`: Your Render backend URL.

## 3. Database
- Use **MongoDB Atlas** for a free cluster.
- Whitelist `0.0.0.0/0` (Render IPs vary).

## Best Practices for Scalability
- **Rate Limiting**: Use `slowapi` in FastAPI to prevent abuse.
- **Caching**: Use Redis to cache Analyzer output.
- **Microservices**: Each Agent can be moved to its own service if load increases.
- **Auth**: Implement JWT via `FastAPI Users`.
