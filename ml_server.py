# from flask import Flask, request, jsonify
# import tensorflow as tf
# import numpy as np
# import requests
# import firebase_admin
# from firebase_admin import credentials, db
# from sklearn.preprocessing import MinMaxScaler
# from flask_cors import CORS
# # from generate_signal import generate_mi_signal
# cred = credentials.Certificate("serviceAccountKey.json")
# firebase_admin.initialize_app(
#     cred, {'databaseURL': "https://ecg-monitor-8adf3-default-rtdb.firebaseio.com"})
# ref = db.reference('users/Sample/ecg_data')
# app = Flask(__name__)
# model = tf.keras.models.load_model("best_ptbxl_model.h5")
# CORS(app)
# # , origins=['http://localhost:5173']

# # @app.route("/predict", methods=["GET"])
# # def predict():
# #     # 1. Get ECG data from Firebase
# #     # url = "https://ecg-monitor-8adf3-default-rtdb.firebaseio.com/ECG_BPMLog"
# #     # res = requests.get(url)
# #     res = ref.get()

# #     if res.status_code != 200:
# #         return jsonify({"error": "Failed to fetch ECG"}), 500

# #     data = res.json()
# #     signal = data.get("signal")
# #     if not signal:
# #         return jsonify({"error": "Invalid signal data"}), 400

# #     # 2. Preprocess
# #     signal = np.array(signal).reshape(1, len(signal), 1)
# #     signal = (signal - np.mean(signal)) / np.std(signal)  # Normalize

# #     # 3. Predict
# #     pred = model.predict(signal)
# #     classes = ["NSR", "MI", "AFib", "PVC", "PAC"]
# #     result = classes[np.argmax(pred)]

# #     return jsonify({"prediction": result})


# def generate_mi_signal(length=5000, fs=500):
#     t = np.linspace(0, length / fs, length)

#     # Basic ECG waveform: base sine wave with some QRS-like spikes
#     ecg = 0.05 * np.sin(2 * np.pi * 1.2 * t)  # baseline drift
#     ecg += 0.3 * np.sin(2 * np.pi * 60 * t) * \
#         (np.random.rand(length) > 0.98)  # QRS
#     ecg += 0.05 * np.sin(2 * np.pi * 5 * t)   # low-frequency wave
#     ecg += 0.01 * np.random.randn(length)     # noise

#     # Add MI characteristics (e.g., ST elevation and T-wave changes)
#     st_elevation = np.zeros_like(t)
#     st_elevation[1000:1500] = 0.15   # ST elevation between 2–3s
#     st_elevation[3000:3500] = -0.10  # inverted T-wave

#     ecg += st_elevation

#     # Normalize
#     ecg = (ecg - np.mean(ecg)) / np.std(ecg)
#     return ecg


# @app.route('/predictt', methods=['GET'])
# def prediction():
#     data = []
#     classes = ['NORM', 'MI', 'AFIB', 'PAC', 'PVC']
#     retrive = ref.get()

#     print("LENGTH OF RETRIVE PREDICT ::", len(list(retrive.items())))
#     retrive = list(retrive.items())[11]
#     data = retrive[1]["signal"]
#     print("DATA :", data)

#     # for timestamp, sig in retrive:
#     #     print(len(timestamp))
#     #     values = sig.get("signal", [])
#     #     # print(f"Timestamp: {timestamp}, Signals: {sig}")
#     #     if (len(data) < 5000):
#     #         data.append(values)
#     #         # data.append(timestamp["signal"])
#     if (len(data) < 5000):
#         scaler = MinMaxScaler()
#         normalized_listt = scaler.fit_transform(
#             np.array(data).reshape(-1, 1)).flatten()

#         # Resample the normalized signal to target length
#         target_length = 5000
#         original_length = len(normalized_listt)

#         original_indices = np.linspace(0, 1, original_length)
#         target_indices = np.linspace(0, 1, target_length)
#         data = np.interp(
#             target_indices, original_indices, normalized_listt)

#         # Preview result
#         print("Length:", len(data))
#         print("Sample Value at index 2337:", data)
#     # signal = generate_mi_signal()
#     print(1)
#     # print(signal)
#     signal = np.array(data)
#     # print(signal)
#     signal = signal.reshape(1, 5000, 1)
#     pred = model.predict(signal)
#     print(pred)
#     pred_class = classes[np.argmax(pred)]
#     print("🩺 Predicted Class:", pred_class)
#     if (pred_class == "NORM"):
#         pred_class = "Normal"
#     elif (pred_class == "PVC"):
#         pred_class = "Premature Ventricular Contraction"
#     elif (pred_class == "PAC"):
#         pred_class = "Premature Atricular Contraction"
#     elif (pred_class == "AFIB"):
#         pred_class = "Atricular Fibrillation"
#     else:
#         pred_class = "Myocardial Infarction"
#     return jsonify({"prediction": pred_class})


# @app.route('/get_ecg_data', methods=['GET'])
# def get_ecg_data():
#     retrive = ref.get('signal')
#     # return jsonify({"status": "ok"})
#     if not retrive:
#         return jsonify({"data": []})

#     # Get the latest signal entry (sorted by timestamp key)
#     entries = list(retrive.items())
#     entries.sort(key=lambda x: x[0])
#     print(entries)  # Sort by timestamp
#     latest_signal_entry = entries[-1][1]
#     combined_signal = []
#     for entry in entries:
#         print(type(entry))
#         # Latest dict: {"signal": [...]}
#         combined_signal.extend(entry[1].get("signal", []))

#     signal = latest_signal_entry.get("signal", [])
#     print("COMBINED SIGNAL :", combined_signal)
#     print("LENGTH OF COMBINED SIGNAL", len(combined_signal))

#     if not signal:
#         return jsonify({"data": []})

#     # Normalize if needed
#     # scaler = MinMaxScaler()
#     # normalized = scaler.fit_transform(
#     #     np.array(signal).reshape(-1, 1)).flatten()

#     # Pagination
#     page = int(request.args.get('page', 1))
#     page_size = int(request.args.get('page_size', 5000))
#     start = (page - 1) * page_size
#     end = start + page_size
#     # paginated_data = signal[start:end]
#     paginated_data = combined_signal[start:end]

#     return jsonify({
#         "data": combined_signal,
#         # "page": page,
#         "page_size": page_size,
#         "total": len(signal)
#     })

#     # print(len(ref.get().values()))]
# if __name__ == "__main__":
#     app.run(debug=True)
from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np
import requests
import firebase_admin
from firebase_admin import credentials, db
from sklearn.preprocessing import MinMaxScaler
from flask_cors import CORS
# from generate_signal import generate_mi_signal
cred = credentials.Certificate("serviceAccountKey.json")
firebase_admin.initialize_app(
    cred, {'databaseURL': "https://ecg-monitor-8adf3-default-rtdb.firebaseio.com"})
ref = db.reference('users/Sample/ecg_data')  # change Gayathri to Harini
app = Flask(__name__)
model = tf.keras.models.load_model("best_ptbxl_model.h5")
CORS(app, origins=['http://localhost:5173'])


@app.route('/predictt', methods=['GET'])
def prediction():
    data = []
    classes = ['NORM', 'MI', 'AFIB', 'PAC', 'PVC']
    retrive = ref.get()
    retrive = list(retrive.items())
    data = retrive[0][1]

    data = data["signal"]

    # for timestamp, sig in retrive:
    #     print(len(timestamp))
    #     values = sig.get("signal", [])
    #     # print(f"Timestamp: {timestamp}, Signals: {sig}")
    #     if (len(data) < 5000):
    #         data.append(values)
    #         # data.append(timestamp["signal"])
    if (len(data) < 5000):
        scaler = MinMaxScaler()
        normalized_listt = scaler.fit_transform(
            np.array(data).reshape(-1, 1)).flatten()

        # Resample the normalized signal to target length
        target_length = 5000
        original_length = len(normalized_listt)

        original_indices = np.linspace(0, 1, original_length)
        target_indices = np.linspace(0, 1, target_length)
        data = np.interp(
            target_indices, original_indices, normalized_listt)

        # Preview result
        print("Length:", len(data))
        # print("Sample Value at index 2337:", data)
    # signal = generate_mi_signal()
    print(1)
    # print(signal)
    signal = np.array(data)
    # print(signal)
    signal = signal.reshape(1, 5000, 1)
    pred = model.predict(signal)
    # print(pred)
    pred_class = classes[np.argmax(pred)]
    print("🩺 Predicted Class:", pred_class)
    if (pred_class == "NORM"):
        pred_class = "Normal"
    elif (pred_class == "PVC"):
        pred_class = "Premature Ventricular Contraction"
    elif (pred_class == "PAC"):
        pred_class = "Premature Atricular Contraction"
    elif (pred_class == "AFIB"):
        pred_class = "Atricular Fibrillation"
    else:
        pred_class = "Myocardial Infarction"
    return jsonify({"prediction": pred_class})


@app.route('/get_ecg_data', methods=['GET'])
def get_ecg_data():
    retrive = ref.get('signal')

    # print("RETRIVE 0", retrive[0])
    entries = []
    for key, value in retrive[0].items():
        # print(value)
        entries.extend(value['signal'])

    if not retrive:
        return jsonify({"data": []})

    latest_signal_entry = entries  # entries[-1][1]
    combined_signal = []
    # for entry in entries:
    #     print(type(entry))
    #     # Latest dict: {"signal": [...]}
    #     combined_signal.extend(entry[1].get("signal", []))

    # signal = latest_signal_entry.get("signal", [])
    signal = latest_signal_entry
    # print(type(latest_signal_entry))
    combined_signal = latest_signal_entry[:30000]
    # print("COMBINED SIGNAL :", combined_signal)
    # print("LENGTH OF COMBINED SIGNAL", len(combined_signal))

    if not signal:
        return jsonify({"data": []})

    # Pagination
    page = int(request.args.get('page', 1))
    # print("PAGE : ", page)
    # page_size = int(request.args.get('page_size', 5000))
    page_size = 5000
    start = (page - 1) * page_size
    end = start + page_size
    num_pages = len(latest_signal_entry)/5000

    paginated_data = latest_signal_entry[start:end]

    return jsonify({
        "data": paginated_data,
        "total_pages": num_pages,
        "page_size": page_size,
        "total": len(signal)
    })

    # print(len(ref.get().values()))]
if __name__ == "__main__":
    app.run(debug=True)
