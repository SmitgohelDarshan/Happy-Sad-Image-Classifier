
import cv2
import numpy as np
import tensorflow as tf

from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware


BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "imageclassifier.keras"

app = FastAPI(
    title="Happy / Sad Image Classifier",
    description="CNN-based Happy and Sad image classification API.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained model
if not MODEL_PATH.exists():
    raise RuntimeError(f"Model file not found: {MODEL_PATH}")

model = tf.keras.models.load_model(MODEL_PATH)


@app.get("/")
def root():
    return {
        "message": "Happy / Sad Image Classifier API",
        "status": "running",
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True,
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    # Read uploaded image bytes
    contents = await file.read()

    if not contents:
        raise HTTPException(
            status_code=400,
            detail="Uploaded image is empty.",
        )

    # Decode image using OpenCV.
    # This preserves the BGR channel order used by cv2.imread().
    image_array = np.frombuffer(contents, np.uint8)
    img = cv2.imdecode(image_array, cv2.IMREAD_COLOR)

    if img is None:
        raise HTTPException(
            status_code=400,
            detail="Unable to read the uploaded image.",
        )

    # Same preprocessing as your notebook (cells 44-45)
    resize = tf.image.resize(img, (256, 256))

    # Normalize pixel values
    normalized_image = resize / 255.0

    # Add batch dimension
    input_image = np.expand_dims(normalized_image, axis=0)

    # Predict using the trained model
    yhat = model.predict(input_image, verbose=0)

    score = float(yhat[0][0])

    # Same classification logic as your notebook (cell 46)
    if score > 0.5:
        prediction = "Sad"
        confidence = score
    else:
        prediction = "Happy"
        confidence = 1 - score

    return {
        "prediction": prediction,
        "confidence": round(confidence * 100, 2),
        "raw_score": round(score, 6),
    }