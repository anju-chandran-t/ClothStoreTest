import os
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
from typing import List

app = FastAPI(title="AURELIA Product API")

@app.get("/health")
def health_check():
    return {"status": "healthy"}

# Serve frontend static files
# Path is relative to the backend/ directory
FRONTEND_DIR = os.path.join(os.path.dirname(__file__), "..", "frontend")

class Product(BaseModel):
    id: str
    name: str
    price: float
    imageUrl: str
    description: str

# Sample product data
PRODUCTS = [
    Product(
        id="item-001",
        name="Obsidian Leather Handbag",
        price=1850.00,
        imageUrl="images/handbag.png",
        description="Crafted from premium Italian leather, featuring subtle Champagne Gold hardware."
    ),
    Product(
        id="item-002",
        name="Aurelia Chronograph Watch",
        price=3200.00,
        imageUrl="images/watch.png",
        description="A sophisticated mechanical watch with a brushed obsidian dial and gold accents."
    ),
    Product(
        id="item-003",
        name="Gradient Eclipse Sunglasses",
        price=450.00,
        imageUrl="images/sunglasses.png",
        description="Sleek, modern designer sunglasses offering 100% UV protection and effortless style."
    )
]

@app.get("/products", response_model=List[Product])
def get_products():
    return PRODUCTS

# Placeholder for AI Concierge
@app.post("/ai-concierge")
def ai_concierge(message: str):
    return {"reply": f"Welcome to Aurelia. You said: '{message}'. How may I assist you further?"}

# Serve static frontend files — must be LAST so API routes take priority
app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")
