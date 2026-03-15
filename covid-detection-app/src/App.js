import { useState } from "react";
import "./App.css";


// ─── DATA ────────────────────────────────────────────────────────────────────

const SYMPTOMS = [
  { id: "fever",       label: "🌡️ Fever",              weight: 3 },
  { id: "cough",       label: "😮‍💨 Dry Cough",          weight: 3 },
  { id: "breath",      label: "💨 Shortness of Breath", weight: 4 },
  { id: "fatigue",     label: "😴 Fatigue",             weight: 2 },
  { id: "taste",       label: "👅 Loss of Taste",       weight: 4 },
  { id: "smell",       label: "👃 Loss of Smell",       weight: 4 },
  { id: "headache",    label: "🤕 Headache",            weight: 2 },
  { id: "bodyache",    label: "💪 Body Ache",           weight: 2 },
  { id: "throat",      label: "🫁 Sore Throat",         weight: 2 },
  { id: "diarrhea",    label: "🤢 Diarrhea",            weight: 2 },
  { id: "chills",      label: "🥶 Chills",              weight: 2 },
  { id: "congestion",  label: "🤧 Nasal Congestion",    weight: 1 },
];

const PHASES = [
  {
    id: 1, title: "Data Collection & Preparation", icon: "🗂️", color: "#00C9FF",
    steps: [
      "Gather COVID patient datasets (symptoms, vitals, PCR results)",
      "Collect features: fever, cough, shortness of breath, loss of taste/smell",
      "Label data: Positive / Negative / Inconclusive",
      "Handle missing values & class imbalance (SMOTE / oversampling)",
      "Split data: 70% train, 15% validation, 15% test",
    ],
  },
  {
    id: 2, title: "System Architecture Design", icon: "🏗️", color: "#F7971E",
    steps: [
      "Design input layer: symptom checklist + vitals form",
      "Choose ML model: Logistic Regression, Random Forest, or Neural Network",
      "Plan API layer (REST/GraphQL) connecting frontend ↔ ML model",
      "Design result engine: Positive → Doctor alert | Negative → Wellness tips",
      "Plan database schema for storing patient records securely",
    ],
  },
  {
    id: 3, title: "ML Model Development", icon: "🧠", color: "#A78BFA",
    steps: [
      "Feature engineering: encode symptoms as binary flags",
      "Train baseline model (Logistic Regression for interpretability)",
      "Experiment with ensemble models (Random Forest, XGBoost)",
      "Evaluate: Accuracy, Precision, Recall, F1-Score, AUC-ROC",
      "Tune hyperparameters via GridSearchCV / Optuna",
    ],
  },
  
  {
    id: 4, title: "Backend Development", icon: "⚙️", color: "#34D399",
    steps: [
      "Build REST API with Flask (Python)",
      "Integrate trained ML model as inference endpoint",
      "Implement patient data validation & sanitization",
      "Add JWT authentication for secure patient sessions",
      "Set up PostgreSQL/MongoDB for audit trail & records",
    ],
  },
  {
    id: 5, title: "Frontend Development", icon: "💻", color: "#F472B6",
    steps: [
      "Build symptom input form (checkboxes + sliders for vitals)",
      "Implement real-time form validation & progress indicator",
      "Design result screen: RED alert (Positive) / GREEN (Negative)",
      "Positive path: 'Please consult a doctor immediately'",
      "Negative path: 'Stay Healthy, Stay Fit! 💪' wellness tips",
    ],
  },
  {
    id: 6, title: "Testing & Validation", icon: "🧪", color: "#FBBF24",
    steps: [
      "Unit test each API endpoint (Pytest / Jest)",
      "Validate model predictions against holdout test set",
      "Conduct UAT with medical professionals for result accuracy",
      "Test edge cases: asymptomatic patients, comorbidities",
      "Performance testing: handle 1000+ concurrent users",
    ],
  },
  {
    id: 7, title: "Deployment & Monitoring", icon: "🚀", color: "#60A5FA",
    steps: [
      "Containerize with Docker, orchestrate with Kubernetes",
      "Deploy on AWS / GCP / Azure with auto-scaling",
      "Set up CI/CD pipeline (GitHub Actions / Jenkins)",
      "Monitor model drift with MLflow / Evidently AI",
      "GDPR/HIPAA compliance: encrypt patient data at rest & in transit",
    ],
  },
];

const TECH_STACK = [
  { layer: "Frontend",  tech: "React.js",        color: "#00C9FF" },
  { layer: "Backend",   tech: "Flask (Python)",  color: "#F7971E" },
  { layer: "ML Model",  tech: "Scikit-learn",    color: "#A78BFA" },
  { layer: "Database",  tech: "PostgreSQL",      color: "#34D399" },
  { layer: "Deploy",    tech: "Docker + AWS",    color: "#F472B6" },
  { layer: "Auth",      tech: "JWT + OAuth2",    color: "#FBBF24" },
];

// ─── DETECTION LOGIC (Frontend simulation — replace with Flask API call) ─────

function analyzeSymptoms(symptoms, vitals) {
  let score = 0;

  // Symptom scoring
  SYMPTOMS.forEach(({ id, weight }) => {
    if (symptoms[id]) score += weight;
  });

  // Vitals scoring
  if (vitals.temperature >= 100.4) score += 3;
  if (vitals.temperature >= 102)   score += 2;
  if (vitals.oxygen <= 94)         score += 4;
  if (vitals.oxygen <= 90)         score += 3;
  if (vitals.heartRate >= 100)     score += 1;

  const maxScore = SYMPTOMS.reduce((s, { weight }) => s + weight, 0) + 13;
  const percent = Math.round((score / maxScore) * 100);

  return {
    result: score >= 10 ? "positive" : "negative",
    score,
    percent,
  };
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function ResultCard({ type, minimal = false }) {
  if (type === "positive") {
    return (
      <div className="result-card positive">
        <div className="result-card-bg">🦠</div>
        <div className="result-icon">🏥</div>
        <div className="result-status">⚠️ COVID POSITIVE</div>
        <p className="result-message">
          <strong>Please consult a doctor immediately.</strong><br />
          Do not ignore your symptoms. Isolate yourself, inform close contacts,
          and seek medical attention as soon as possible. Your health matters — stay strong! 💙
        </p>
        {!minimal && (
          <div className="result-tips">
            📞 Call Emergency: <strong>911</strong><br />
            🏥 Visit nearest COVID testing center<br />
            💊 Telemedicine: consult online doctor<br />
            🏠 Self-isolate for at least 10 days
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="result-card negative">
      <div className="result-card-bg">✨</div>
      <div className="result-icon">🎉</div>
      <div className="result-status">✅ COVID NEGATIVE</div>
      <p className="result-message">
        <strong>Great news! You tested negative.</strong><br />
        Stay Healthy, Stay Fit! 💪 Keep maintaining good hygiene, eat nutritious
        food, exercise regularly, and protect those around you. You're doing amazing — keep it up! 🌟
      </p>
      {!minimal && (
        <div className="result-tips">
          🥗 Eat nutritious, balanced meals<br />
          🏃 Exercise at least 30 min daily<br />
          😷 Keep wearing a mask in crowds<br />
          💤 Get 7–8 hours of sleep every night
        </div>
      )}
    </div>
  );
}

// ─── PAGE: HOME ───────────────────────────────────────────────────────────────

function HomePage({ setPage }) {
  return (
    <div className="home-page">
      <div className="home-icon">🦠</div>
      <p className="greet">Welcome To</p>
      <h1 className="home-title">COVID Detection System</h1>
      <p className="home-subtitle">
        Answer a few questions about your symptoms and vitals. Our system will
        analyze your data and give you an instant assessment.
      </p>
      <div className="home-buttons">
        <button className="btn-primary" onClick={() => setPage("form")}>
          🩺 Start Symptom Check
        </button>
        <button className="btn-secondary" onClick={() => setPage("roadmap")}>
          📍 View System Roadmap
        </button>
      </div>
    </div>
  );
}

// ─── PAGE: FORM ───────────────────────────────────────────────────────────────

function FormPage({ setPage, setFinalResult, setPatientInfo }) {
  const [step, setStep] = useState(1); // 1 = info, 2 = symptoms, 3 = vitals
  const [info, setInfo] = useState({ name: "", age: "", gender: "Male" });
  const [symptoms, setSymptoms] = useState({});
  const [vitals, setVitals] = useState({ temperature: 98.6, oxygen: 98, heartRate: 72 });

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const toggleSymptom = (id) =>
    setSymptoms((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleSubmit = () => {
    const analysis = analyzeSymptoms(symptoms, vitals);
    setPatientInfo({ ...info, vitals, symptoms });
    setFinalResult(analysis);
    setPage("loading");
    setTimeout(() => setPage("result"), 2200);
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <button className="page-back-btn" onClick={() => setPage("home")}>
          ←
        </button>

        <h2 className="form-title">
          {step === 1 ? "Patient Information" : step === 2 ? "Symptom Checker" : "Vital Signs"}
        </h2>
        <p className="form-desc">
          {step === 1 ? "Enter your basic details" : step === 2 ? "Select all symptoms you are experiencing" : "Enter or adjust your current vitals"}
        </p>

        <div className="progress-bar-wrap">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        {/* Step 1: Patient Info */}
        {step === 1 && (
          <div className="form-card">
            <div className="form-card-title">👤 Basic Details</div>
            <div className="input-group">
              <div>
                <label className="input-label">Full Name</label>
                <input
                  className="input-field"
                  placeholder="Enter your name"
                  value={info.name}
                  onChange={(e) => setInfo({ ...info, name: e.target.value })}
                />
              </div>
              <div>
                <label className="input-label">Age</label>
                <input
                  className="input-field"
                  type="number"
                  placeholder="Your age"
                  value={info.age}
                  onChange={(e) => setInfo({ ...info, age: e.target.value })}
                />
              </div>
            </div>
            <div className="input-group full">
              <div>
                <label className="input-label">Gender</label>
                <select
                  className="input-field"
                  value={info.gender}
                  onChange={(e) => setInfo({ ...info, gender: e.target.value })}
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Symptoms */}
        {step === 2 && (
          <div className="form-card">
            <div className="form-card-title">🤒 Select Your Symptoms</div>
            <div className="symptoms-grid">
              {SYMPTOMS.map(({ id, label }) => (
                <div
                  key={id}
                  className={`symptom-item ${symptoms[id] ? "checked" : ""}`}
                  onClick={() => toggleSymptom(id)}
                >
                  <div className="symptom-checkbox">
                    {symptoms[id] && <span className="symptom-check-icon">✓</span>}
                  </div>
                  <span className="symptom-label">{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Vitals */}
        {step === 3 && (
          <div className="form-card">
            <div className="form-card-title">📊 Vital Signs</div>
            <div className="vitals-grid">
              <div className="vital-item">
                <label>
                  🌡️ Temperature (°F)
                  <span>{vitals.temperature}°F</span>
                </label>
                <input
                  type="range" className="vital-slider"
                  min="95" max="106" step="0.1"
                  value={vitals.temperature}
                  onChange={(e) => setVitals({ ...vitals, temperature: parseFloat(e.target.value) })}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#475569", marginTop: "4px" }}>
                  <span>95°F</span><span>Normal: 98.6°F</span><span>106°F</span>
                </div>
              </div>
              <div className="vital-item">
                <label>
                  🫁 Oxygen Saturation (SpO2)
                  <span style={{ color: vitals.oxygen < 95 ? "#FF416C" : "#00C9FF" }}>{vitals.oxygen}%</span>
                </label>
                <input
                  type="range" className="vital-slider"
                  min="70" max="100" step="1"
                  value={vitals.oxygen}
                  onChange={(e) => setVitals({ ...vitals, oxygen: parseInt(e.target.value) })}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#475569", marginTop: "4px" }}>
                  <span>70%</span><span>Normal: 95–100%</span><span>100%</span>
                </div>
              </div>
              <div className="vital-item">
                <label>
                  ❤️ Heart Rate (BPM)
                  <span>{vitals.heartRate} bpm</span>
                </label>
                <input
                  type="range" className="vital-slider"
                  min="40" max="150" step="1"
                  value={vitals.heartRate}
                  onChange={(e) => setVitals({ ...vitals, heartRate: parseInt(e.target.value) })}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#475569", marginTop: "4px" }}>
                  <span>40</span><span>Normal: 60–100 bpm</span><span>150</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: "flex", gap: "12px" }}>
          {step > 1 && (
            <button
              className="btn-secondary"
              style={{ flex: 1, padding: "14px", borderRadius: "12px", fontSize: "15px" }}
              onClick={() => setStep(step - 1)}
            >
              ← 
            </button>
          )}
          {step < totalSteps ? (
            <button
              className="submit-btn"
              style={{ flex: 2 }}
              disabled={step === 1 && !info.name}
              onClick={() => setStep(step + 1)}
            >
              Next →
            </button>
          ) : (
            <button className="submit-btn" style={{ flex: 2 }} onClick={handleSubmit}>
              🔍 Analyze My Symptoms
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── PAGE: LOADING ────────────────────────────────────────────────────────────

function LoadingPage() {
  return (
    <div className="loading-page">
      <div className="spinner" />
      <p className="loading-text">Analyzing your symptoms...</p>
      <p style={{ color: "#334155", fontSize: "13px" }}>Please! Wait for a moment</p>
    </div>
  );
}

// ─── PAGE: RESULT ─────────────────────────────────────────────────────────────

function ResultPage({ result, patientInfo, setPage }) {
  if (!result) return null;
  return (
    <div className="result-page">
      <ResultCard type={result.result} />

      {/* Patient info summary */}
      <div style={{ maxWidth: "560px", width: "100%", marginTop: "20px" }}>
        <div className="result-patient-info" style={{
          background: "#111827", border: "1px solid #1e293b",
          borderRadius: "12px", padding: "16px 20px", color: "#94a3b8", fontSize: "13px"
        }}>
          <p>👤 <strong style={{ color: "#f1f5f9" }}>{patientInfo?.name || "Patient"}</strong> &nbsp;|&nbsp; Age: {patientInfo?.age} &nbsp;|&nbsp; {patientInfo?.gender}</p>
          <p style={{ marginTop: "6px" }}>
   {patientInfo?.vitals?.temperature}°F &nbsp;|&nbsp;
            🫁 SpO2: {patientInfo?.vitals?.oxygen}% &nbsp;|&nbsp;
            ❤️ {patientInfo?.vitals?.heartRate} bpm
          </p>
          <p style={{ marginTop: "6px" }}>
            📊 Risk Score: <strong style={{ color: result.result === "positive" ? "#FF416C" : "#34D399" }}>{result.percent}%</strong>
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
          <button className="btn-primary" style={{ flex: 1 }} onClick={() => setPage("form")}>
            🔄 Test Again
          </button>
          <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setPage("home")}>
            🏠 Home
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE: ROADMAP ────────────────────────────────────────────────────────────

function RoadmapPage({ setPage }) {
  const [activePhase, setActivePhase] = useState(null);
  const [previewResult, setPreviewResult] = useState(null);

  return (
    <div className="roadmap-page">
      <div className="roadmap-container">
        <button className="page-back-btn" onClick={() => setPage("home")}>←</button>

        <div className="roadmap-header">
          <h1 className="roadmap-title">🗺️ System Development Roadmap</h1>
          <p className="roadmap-subtitle">Complete guide from data collection to deployment</p>
        </div>

        {/* Preview result cards */}
        <div className="preview-section">
          <p className="preview-label">Preview Patient Result Screens</p>
          <div className="preview-buttons">
            {["positive", "negative", null].map((type, i) => (
              <button
                key={i}
                className={`preview-btn ${previewResult === type ? (type === "positive" ? "pos" : type === "negative" ? "neg" : "hide") : ""}`}
                onClick={() => setPreviewResult(previewResult === type ? undefined : type)}
              >
                {type === "positive" ? "🔴 Positive" : type === "negative" ? "🟢 Negative" : "✖ Hide"}
              </button>
            ))}
          </div>
          {previewResult !== null && previewResult !== undefined && (
            <div className="preview-result-wrap">
              <ResultCard type={previewResult} minimal />
            </div>
          )}
        </div>

        {/* Timeline */}
        <div className="timeline">
          <div className="timeline-line" />
          {PHASES.map((phase, idx) => (
            <div key={phase.id} className="timeline-row">
              <div
                className="phase-bubble"
                onClick={() => setActivePhase(activePhase === idx ? null : idx)}
                style={{
                  background: `radial-gradient(circle, ${phase.color}33, ${phase.color}11)`,
                  border: `2px solid ${phase.color}`,
                  boxShadow: activePhase === idx ? `0 0 20px ${phase.color}66` : "none",
                }}
              >
                {phase.icon}
              </div>
              <div
                className={`phase-card ${activePhase === idx ? "active" : ""}`}
                onClick={() => setActivePhase(activePhase === idx ? null : idx)}
                style={{
                  border: `1px solid ${activePhase === idx ? phase.color + "55" : "#1e293b"}`,
                  boxShadow: activePhase === idx ? `0 4px 20px ${phase.color}22` : "none",
                }}
              >
                <div className="phase-card-header">
                  <div>
                    <span className="phase-label" style={{ color: phase.color }}>Phase {phase.id}</span>
                    <h3 className="phase-name">{phase.title}</h3>
                  </div>
                  <span className="phase-chevron" style={{
                    color: phase.color,
                    transform: activePhase === idx ? "rotate(180deg)" : "none"
                  }}>▾</span>
                </div>
                {activePhase === idx && (
                  <div className="phase-steps">
                    {phase.steps.map((step, si) => (
                      <div key={si} className="step-row">
                        <span className="step-num" style={{ color: phase.color }}>{si + 1}.</span>
                        <span className="step-text">{step}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="tech-stack">
          <h3 className="tech-stack-title">🛠️ Recommended Tech Stack</h3>
          <div className="tech-grid">
            {TECH_STACK.map((item) => (
              <div key={item.layer} className="tech-item" style={{ border: `1px solid ${item.color}33` }}>
                <div className="tech-layer" style={{ color: item.color }}>{item.layer}</div>
                <div className="tech-name">{item.tech}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="disclaimer">
          ⚠️ This system is a decision-support tool only. Always consult qualified medical professionals.
        </p>
      </div>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");
  const [finalResult, setFinalResult] = useState(null);
  const [patientInfo, setPatientInfo] = useState(null);

  const renderPage = () => {
    switch (page) {
      case "home":    return <HomePage setPage={setPage} />;
      case "form":    return <FormPage setPage={setPage} setFinalResult={setFinalResult} setPatientInfo={setPatientInfo} />;
      case "loading": return <LoadingPage />;
      case "result":  return <ResultPage result={finalResult} patientInfo={patientInfo} setPage={setPage} />;
      case "roadmap": return <RoadmapPage setPage={setPage} />;
      default:        return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="app">
      {renderPage()}

      {/* Bottom Nav */}
      {page !== "loading" && (
        <nav className="nav-bar">
          <button className={`nav-btn ${page === "home" ? "active" : ""}`} onClick={() => setPage("home")}>🏠 Home</button>
          <button className={`nav-btn ${page === "form" ? "active" : ""}`} onClick={() => setPage("form")}>🩺 Check</button>
          <button className={`nav-btn ${page === "roadmap" ? "active" : ""}`} onClick={() => setPage("roadmap")}>📍 Roadmap</button>
        </nav>
      )}
    </div>
  );
}
