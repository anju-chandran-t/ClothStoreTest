# AURELIA | Luxury Fashion Store

![AURELIA Banner](https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200&h=400)

**AURELIA** is a premium, minimalist web application for a luxury fashion brand. Built with a focus on high-end aesthetics, smooth animations, and a seamless shopping experience.

## ✨ Features

-   **High-End Design**: Minimalist luxury aesthetic with glassmorphism effects and modern typography.
-   **Dynamic Collection**: Products are served via a FastAPI backend for real-time updates.
-   **Interactive Cart**: Full shopping cart functionality with local persistence.
-   **Responsive Experience**: Fully optimized for desktop, tablet, and mobile devices.
-   **AI Concierge (Ready)**: Backend endpoint prepared for AI-driven customer assistance.
-   **Cloud Native**: Containerized with Docker, ready for deployment on Google Cloud Run.

## 🛠️ Technology Stack

-   **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (ES6+).
-   **Backend**: Python 3.9+, [FastAPI](https://fastapi.tiangolo.com/), Uvicorn.
-   **DevOps**: Docker, Google Cloud Run.

## 🚀 Getting Started

### Prerequisites

-   Python 3.9 or higher
-   Pip (Python package manager)

### Local Development

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/YOUR_USERNAME/ClothStoreTest.git
    cd ClothStoreTest
    ```

2.  **Install dependencies**:
    ```bash
    pip install -r backend/requirements.txt
    ```

3.  **Run the application**:
    You can run the provided batch file (Windows):
    ```bash
    run.bat
    ```
    Or manually start the FastAPI server:
    ```bash
    cd backend
    uvicorn main:app --reload
    ```
    The application will be available at `http://127.0.0.1:8000`.

## 🐳 Docker Deployment

The project includes a `Dockerfile` for easy containerization.

1.  **Build the image**:
    ```bash
    docker build -t aurelia-store .
    ```

2.  **Run the container**:
    ```bash
    docker run -p 8080:8080 aurelia-store
    ```

## ☁️ Deploy to Google Cloud Run

This project is optimized for Google Cloud Run.

1.  **Enable Artifact Registry and Cloud Run APIs**.
2.  **Build and Push the image**:
    ```bash
    gcloud builds submit --tag gcr.io/[PROJECT_ID]/aurelia-store
    ```
3.  **Deploy**:
    ```bash
    gcloud run deploy aurelia-store --image gcr.io/[PROJECT_ID]/aurelia-store --platform managed --allow-unauthenticated
    ```

## 📂 Project Structure

```text
ClothStoreTest/
├── backend/            # FastAPI server and business logic
│   ├── main.py         # Application entry point
│   └── requirements.txt # Python dependencies
├── frontend/           # Static assets and UI
│   ├── index.html      # Landing page
│   ├── css/            # Stylesheets
│   ├── js/             # Application logic
│   └── images/         # Product and branding assets
├── Dockerfile          # Container configuration
├── .gitignore          # Git exclusion rules
└── run.bat             # Local startup script
```

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

*Crafted with excellence by AURELIA Design Team.*
