# Use slim Python image for smaller container size
FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Install dependencies first (layer caching)
COPY backend/requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend and frontend files
COPY backend/ ./backend/
COPY frontend/ ./frontend/

# Cloud Run injects PORT env variable (defaults to 8080)
ENV PORT=8080

# Create a non-root user and switch to it
RUN useradd -m appuser
USER appuser

# Run uvicorn from backend directory, binding to Cloud Run's PORT
WORKDIR /app/backend
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]
