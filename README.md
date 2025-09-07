

# 🫀 Real-Time AI based Heart Monitoring and Alert System

This project implements a **real-time ECG monitoring system** with the following pipeline:
1. **ECG Data Collection** using an **ESP32 microcontroller** and ECG sensor.
2. **Data Upload** to **Firebase Realtime Database**.
3. **Backend (Flask + TensorFlow)** for fetching ECG signals, preprocessing, and predicting cardiac conditions using a trained ML model.
4. **Frontend (React + ECharts)** for **visualizing ECG signals** in real-time with pagination and displaying model predictions.

---

## 📡 Data Collection

- The ECG signal is collected using an **ECG sensor module** connected to an **ESP32 (WROOM-32)**.
- Sampling is done at **500 Hz** → ~5000 data points for 10 seconds.
- Each reading is captured using `analogRead(ecgPin)`.
- The data is packed into **JSON format** and uploaded to Firebase.

Example JSON payload:
```json
{
  "signal": [2034, 2040, 2048, 2032, ...]
}
````

---

## 🔥 Firebase Integration

* ECG data is uploaded to **Firebase Realtime Database**.
* Data structure:

```
users/
  Sample/
    ecg_data/
      <timestamp>/
        signal: [ .... ]
```

* The ESP32 uploads raw ECG values via **HTTPClient PUT request**:

```cpp
http.PUT(json);
```

---

## 🧠 Machine Learning Model

### Dataset

* Model trained on the **[PTB-XL dataset](https://physionet.org/content/ptb-xl/1.0.1/)**.
* Dataset contains **12-lead ECG recordings** annotated with various cardiac conditions.

### Preprocessing

* Normalization using `MinMaxScaler`.
* Signals are resampled to **5000 samples**.
* Noise filtering applied.

### Model

* Built using **TensorFlow / Keras**.
* CNN-based architecture trained to classify:

  * Normal (NORM)
  * Myocardial Infarction (MI)
  * Atrial Fibrillation (AFIB)
  * Premature Atrial Contraction (PAC)
  * Premature Ventricular Contraction (PVC)

### Training & Accuracy

* Dataset split: **80% training / 20% testing**.
* Model trained for 30 epochs with Adam optimizer.
* Achieved **\~92% accuracy** on the test set.

### Deployment

* Model exported as `.h5` file (`best_ptbxl_model.h5`).
* Loaded in Flask backend for predictions.

---

## ⚙️ Backend (Flask)

* Implements 2 key routes:

  * `/get_ecg_data` → Fetch ECG signal from Firebase.
  * `/predictt` → Preprocess latest signal and predict class.

Example prediction response:

```json
{
  "prediction": "Atrial Fibrillation"
}
```

* CORS enabled for communication with React frontend.

---

## 💻 Frontend (React + ECharts)

* Built with **React**.
* Uses **ECharts** (`echarts-for-react`) to display ECG signals.
* **Pagination + Slider** to navigate large ECG data (5000+ points).
* **Auto-refresh every 25s** to fetch new data from backend.

### Pages

* **Home Page**

  * Information about heart and diseases detected.
  * Shows last prediction result from model.
* **Visualise Page**

  * ECG plotting with zoom, pan, and pagination.
  * Slider to navigate by minutes/pages.

---

## 🚀 How to Run

### 1. ESP32 (Firmware)

* Flash the Arduino sketch on ESP32.
* Configure:

  ```cpp
  #define WIFI_SSID "your_wifi"
  #define WIFI_PASSWORD "your_password"
  #define FIREBASE_HOST "https://<your-project>.firebaseio.com"
  #define FIREBASE_AUTH "<database_secret>"
  ```

### 2. Backend (Flask)

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### 3. Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

---

## 📊 Example Output

**Prediction:**

```
🩺 Predicted Class: Myocardial Infarction
```

**ECG Plot:**

* Real-time ECG waveform with visible **P, QRS, T waves**.
* Interactive plot with zoom/pan.

---

## 🏆 Features

* ✅ Real-time ECG acquisition from ESP32.
* ✅ Firebase cloud integration for storage.
* ✅ ML model trained on PTB-XL dataset.
* ✅ Prediction of **Normal / MI / AFIB / PAC / PVC**.
* ✅ React + ECharts visualization with pagination & slider.

---



