from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow React (localhost:3000) to call this API

# ── Symptom weights (mirror of frontend) ─────────────────────────────────────
SYMPTOM_WEIGHTS = {
    "fever":       3,
    "cough":       3,
    "breath":      4,
    "fatigue":     2,
    "taste":       4,
    "smell":       4,
    "headache":    2,
    "bodyache":    2,
    "throat":      2,
    "diarrhea":    2,
    "chills":      2,
    "congestion":  1,
}

MAX_SYMPTOM_SCORE = sum(SYMPTOM_WEIGHTS.values())  # 31
MAX_VITAL_SCORE   = 13
MAX_TOTAL_SCORE   = MAX_SYMPTOM_SCORE + MAX_VITAL_SCORE  # 44
POSITIVE_THRESHOLD = 10


# ── Helper: score vitals ──────────────────────────────────────────────────────
def score_vitals(temperature, oxygen, heart_rate):
    score = 0
    if temperature >= 100.4: score += 3
    if temperature >= 102:   score += 2
    if oxygen      <= 94:    score += 4
    if oxygen      <= 90:    score += 3
    if heart_rate  >= 100:   score += 1
    return score


# ── Helper: score symptoms ────────────────────────────────────────────────────
def score_symptoms(symptoms: dict) -> int:
    return sum(SYMPTOM_WEIGHTS.get(k, 0) for k, v in symptoms.items() if v)


# ── Routes ────────────────────────────────────────────────────────────────────

@app.route("/", methods=["GET"])
def health_check():
    return jsonify({"status": "COVID Detection API is running ✅"})


@app.route("/predict", methods=["POST"])
def predict():
    """
    Expects JSON body:
    {
        "symptoms": {
            "fever": true,
            "cough": false,
            ...
        },
        "vitals": {
            "temperature": 101.2,
            "oxygen": 96,
            "heartRate": 88
        },
        "patient": {
            "name": "John Doe",
            "age": 30,
            "gender": "Male"
        }
    }
    """
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "No data provided"}), 400

        symptoms    = data.get("symptoms", {})
        vitals      = data.get("vitals", {})
        patient     = data.get("patient", {})

        temperature = float(vitals.get("temperature", 98.6))
        oxygen      = float(vitals.get("oxygen", 98))
        heart_rate  = float(vitals.get("heartRate", 72))

        # Score calculation
        symptom_score = score_symptoms(symptoms)
        vital_score   = score_vitals(temperature, oxygen, heart_rate)
        total_score   = symptom_score + vital_score
        percent       = round((total_score / MAX_TOTAL_SCORE) * 100)

        result = "positive" if total_score >= POSITIVE_THRESHOLD else "negative"

        # Build response
        response = {
            "result":         result,
            "score":          total_score,
            "percent":        percent,
            "symptom_score":  symptom_score,
            "vital_score":    vital_score,
            "patient":        patient,
            "message": (
                "⚠️ COVID Positive detected. Please consult a doctor immediately."
                if result == "positive"
                else "✅ COVID Negative. Stay Healthy, Stay Fit! 💪"
            ),
            "recommendation": (
                "Isolate yourself, inform close contacts, and seek medical help immediately."
                if result == "positive"
                else "Maintain good hygiene, eat well, exercise, and stay safe."
            )
        }

        return jsonify(response), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ── Run ───────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    print("🦠 COVID Detection Flask API starting on http://localhost:5000")
    app.run(debug=True, port=5000)
