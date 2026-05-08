@echo off
start cmd /k "cd backend && uvicorn main:app --reload"
start cmd /k "cd frontend && python -m http.server 8080"
echo "AURELIA Backend  started on http://127.0.0.1:8000"
echo "AURELIA Frontend started on http://127.0.0.1:8080"
timeout /t 2 >nul
start http://127.0.0.1:8080
