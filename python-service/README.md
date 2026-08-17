# KALYATRI Python Computational Microservice

FastAPI backend service responsible for:
- Live Fare Calculation (Base fare + per km + minimum fare)
- Dynamic Surge Pricing based on active ride requests vs online driver supply
- ETA Estimation based on Bhubaneswar traffic speed models
- Nearest Driver Matching using Haversine spatial calculations

## Local Setup & Execution

```bash
cd python-service
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 main.py
```
Or with uvicorn:
```bash
uvicorn main:app --reload --port 8000
```

## Deployment

Deploy for free on [Render](https://render.com) or [Railway](https://railway.app):
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Environmental variable in Next.js: `NEXT_PUBLIC_PYTHON_SERVICE_URL=https://your-service.onrender.com`
