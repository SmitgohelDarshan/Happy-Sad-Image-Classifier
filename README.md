# Happy-Sad Image Classification

A simple image classification web application built using **CNN, TensorFlow, FastAPI, and React**. Users can upload an image, and the trained model predicts whether the facial expression is Happy or Sad.

![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)
![TensorFlow](https://img.shields.io/badge/TensorFlow-Deep%20Learning-FF6F00?logo=tensorflow&logoColor=white)
![Keras](https://img.shields.io/badge/Keras-Neural%20Networks-D00000?logo=keras&logoColor=white)
![OpenCV](https://img.shields.io/badge/OpenCV-Image%20Processing-5C3EE8?logo=opencv&logoColor=white)
![NumPy](https://img.shields.io/badge/NumPy-Array%20Processing-013243?logo=numpy&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?logo=css3&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide-Icons-F56565?logo=lucide&logoColor=white)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [CNN Model](#cnn-model)
- [Installation and Setup](#installation-and-setup)
- [API Documentation](#api-documentation)
- [How It Works](#how-it-works)
- [Limitations](#limitations)
- [Future Improvements](#future-improvements)

---

## Overview

I built this project to understand how a Deep Learning model can be integrated into a web application.

The model is trained on Happy and Sad facial expression images using a Convolutional Neural Network (CNN). After training, I saved the model and integrated it with a FastAPI backend and React frontend.

Users can upload an image through the web interface and get the predicted expression along with its confidence score.

## Features

- Classifies images into Happy and Sad categories.
- CNN model trained using TensorFlow and Keras.
- Upload an image and preview it before prediction.
- Image preprocessing using OpenCV and TensorFlow.
- Prediction with confidence score.
- FastAPI backend for model inference.
- React frontend with a responsive interface.
- Swagger UI for API testing.

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python, JavaScript |
| Deep Learning | TensorFlow, Keras |
| Model | CNN |
| Image Processing | OpenCV, NumPy |
| Backend | FastAPI, Uvicorn |
| Frontend | React.js, Vite |
| Styling | CSS |
| Package Management | pip, npm |

## Project Structure

```text
Happy-Sad-Image-Classification/
│
├── backend/
│   ├── app/
│   │   └── main.py
│   │
│   ├── models/
│   │   └── imageclassifier.keras
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── index.html
│
├── Image_Classifier.ipynb
└── README.md
```

## CNN Model

The model uses three convolutional layers to extract image features, followed by pooling layers and dense layers for classification.

### Model Architecture

| Layer | Configuration |
|---|---|
| Input | 256 × 256 × 3 |
| Conv2D | 16 filters, 3 × 3, ReLU |
| MaxPooling2D | Pooling |
| Conv2D | 32 filters, 3 × 3, ReLU |
| MaxPooling2D | Pooling |
| Conv2D | 16 filters, 3 × 3, ReLU |
| MaxPooling2D | Pooling |
| Flatten | Feature conversion |
| Dense | 256 neurons, ReLU |
| Output | 1 neuron, Sigmoid |

### Training Configuration

| Parameter | Value |
|---|---|
| Optimizer | Adam |
| Loss Function | Binary Crossentropy |
| Metric | Accuracy |
| Epochs | 20 |
| Image Size | 256 × 256 |
| Output Classes | Happy, Sad |

### Prediction Logic

The model uses a Sigmoid output to generate a score between 0 and 1.

| Output Score | Prediction |
|---|---|
| ≤ 0.5 | Happy |
| > 0.5 | Sad |

## Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

- Python
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/SmitgohelDarshan/Happy-Sad-Image-Classifier
cd Happy-Sad-Image-Classification
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## API Documentation

The backend uses FastAPI to receive images and return predictions.

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| GET | `/health` | Check backend and model status |
| POST | `/predict` | Predict Happy or Sad |

### Predict Endpoint

**Request:** Send an image using `multipart/form-data` with the field name `file`.

**Example Response:**

```json
{
  "prediction": "Happy",
  "confidence": 98.45,
  "raw_score": 0.0155
}
```

*Example values are illustrative.*

Interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

## How It Works

1. The user uploads an image through the React frontend.
2. React sends the image to the FastAPI backend.
3. OpenCV reads the uploaded image.
4. TensorFlow resizes the image to 256 × 256 pixels and normalizes its pixel values.
5. The processed image is passed to the trained CNN model.
6. The model predicts whether the image belongs to the Happy or Sad class.
7. FastAPI returns the prediction and confidence score.
8. React displays the result to the user.

## Limitations

- The model is trained only for two categories: Happy and Sad.
- Predictions depend on the quality and type of training images.
- Images with multiple faces or unclear expressions may produce incorrect results.
- The prediction represents the model's classification, not a reliable measurement of someone's actual emotional state.