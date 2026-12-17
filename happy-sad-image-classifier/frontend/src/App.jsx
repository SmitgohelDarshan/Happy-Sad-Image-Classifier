
import React, { useEffect, useRef, useState } from 'react';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
).replace(/\/$/, '');

export default function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const inputRef = useRef(null);

  // Generate and clean up image preview URL
  useEffect(() => {
    if (!file) {
      setPreview('');
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [file]);

  // Handle image selection
  function chooseFile(nextFile) {
    setError('');
    setResult(null);

    if (!nextFile) return;

    if (!nextFile.type.startsWith('image/')) {
      setError('Please upload a valid image file.');
      return;
    }

    setFile(nextFile);
  }

  // Send image to FastAPI
  async function handleSubmit(event) {
    event.preventDefault();

    if (!file) {
      setError('Please select an image before analyzing.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || 'Unable to analyze the uploaded image.'
        );
      }

      setResult(data);

    } catch (err) {
      setError(
        err.message ||
        'Unable to connect to the server. Please check your backend.'
      );
    } finally {
      setLoading(false);
    }
  }

  // Reset everything for a new prediction
  function reset() {
    setFile(null);
    setResult(null);
    setError('');
    setLoading(false);

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }

  return (
    <main className="page-shell">

      <nav className="topbar">
        <a className="brand" href="#">
          <span className="brand-mark">✦</span>
          MoodVision
        </a>

        <span className="top-tag">
          CNN · IMAGE CLASSIFICATION
        </span>
      </nav>

      <section className="hero">

        <div className="eyebrow">
          <span className="pulse" />
          AI-POWERED IMAGE CLASSIFICATION
        </div>

        <h1>
          Discover the<br />
          <span>facial expression.</span>
        </h1>

        <p className="hero-copy">
          Upload an image and let our Convolutional Neural Network
          classify the facial expression as Happy or Sad.
        </p>

        <form className="classifier-card" onSubmit={handleSubmit}>

          <div className="card-heading">
            <div>
              <p className="step-label">STEP 01 · IMAGE INPUT</p>
              <h2>Select your image</h2>
            </div>

            <span className="format-pill">
              JPG · PNG · WEBP
            </span>
          </div>

          <input
            ref={inputRef}
            className="file-input"
            type="file"
            accept="image/*"
            onChange={(event) =>
              chooseFile(event.target.files?.[0])
            }
          />

          {!preview ? (

            <button
              type="button"
              className="drop-zone"
              onClick={() => inputRef.current?.click()}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                chooseFile(event.dataTransfer.files?.[0]);
              }}
            >
              <span className="upload-icon">↑</span>

              <strong>Upload an image to get started</strong>

              <span>
                Drag and drop your image here or{' '}
                <u>browse files</u>
              </span>

              <small>
                Supported image formats · No fixed upload size limit
              </small>
            </button>

          ) : (

            <div className="preview-wrap">

              <img
                src={preview}
                alt="Selected image preview"
              />

              <div className="preview-overlay">

                <span>{file?.name ?? 'Selected image'}</span>

                <button
                  type="button"
                  className="change-btn"
                  onClick={() => inputRef.current?.click()}
                >
                  Change image
                </button>

              </div>
            </div>
          )}

          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}

          <button
            className="predict-btn"
            type="submit"
            disabled={!file || loading}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Analyzing your image...
              </>
            ) : (
              <>
                Analyze expression
                <span>↗</span>
              </>
            )}
          </button>

          {result && file && (

            <section
              className={`result-panel ${
                result.prediction.toLowerCase()
              }`}
              aria-live="polite"
            >

              <div className="result-top">

                <div>
                  <p className="step-label">
                    STEP 02 · CLASSIFICATION RESULT
                  </p>

                  <h3>
                    {result.prediction === 'Happy' ? '😊' : '😔'}{' '}
                    {result.prediction}
                  </h3>
                </div>

                <div className="confidence">
                  <strong>{result.confidence}%</strong>
                  <span>Prediction confidence</span>
                </div>

              </div>

              <div className="meter">
                <span
                  style={{
                    width: `${result.confidence}%`
                  }}
                />
              </div>

              <p className="result-note">
                The CNN model identified this image as{' '}
                <strong>{result.prediction}</strong>.
              </p>

              <p className="result-note">
                Sad probability: {result.sad_probability}%
              </p>

              <button
                type="button"
                className="try-again"
                onClick={reset}
              >
                Analyze another image ↻
              </button>

            </section>
          )}

        </form>

        <div className="class-legend">

          <div>
            <span className="legend-emoji">😊</span>

            <span>
              <b>Happy</b>
              <small>Class 0 · Output ≤ 0.5</small>
            </span>
          </div>

          <div>
            <span className="legend-emoji">😔</span>

            <span>
              <b>Sad</b>
              <small>Class 1 · Output &gt; 0.5</small>
            </span>
          </div>

        </div>

      </section>

      <footer>
        <span>
          Powered by React · FastAPI · TensorFlow
        </span>

        <span>
          CNN-based image classification · Educational project
        </span>
      </footer>

    </main>
  );
}