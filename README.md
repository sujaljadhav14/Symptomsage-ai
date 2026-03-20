# 🏥 SymptomSage AI
### *The Intelligent First Responder for Modern Healthcare*

---

## 🟦 Team & Product
**Product Name:** SymptomSage AI  
**The Mission:** An AI-powered, conversational health assistant that provides early medical guidance, helping patients bridge the gap before professional consultation.

### **Core Promise**
- ⚡ **Fast & Fluid:** Instant responses to critical health inquiries.
- 🕒 **Always Available:** 24/7 access to medical logic.
- 📶 **Network Resilient:** Accessible even in low-network or offline conditions.

**Built With:**
- 🔹 **Google Gemini 2.0 Flash** (Model: `gemini-2.0-flash-exp`)
- 🔹 **Google Cloud Ecosystem** (Cloud Run, Artifact Registry, Maps API)

---

## ⚠️ The Core Problem
Healthcare accessibility is broken by three main barriers:
1.  **Patient Confusion:** Users don't know the severity of their symptoms or if immediate action is needed.
2.  **Delayed Access:** Doctors are rarely available for "instant" triage, and clinics can be far.
3.  **Inflexible Apps:** Most existing health apps are slow, text-heavy, and fail without a strong internet connection.

---

## 🔄 System Workflow

```mermaid
graph TD
    A[User Symptom] --> B{Choose Mode}
    B -- Voice/Live --> C[Gemini Live API]
    B -- Low Network --> D[Local Expert Engine]
    B -- Medical Image --> E[Gemini Vision Analysis]
    
    C --> F[Real-time Triage Logic]
    D --> F
    E --> F
    
    F --> G[Risk Assessment & Summary]
    G --> H{High Risk?}
    
    H -- Yes --> I[Hospital Locator & Maps]
    H -- No --> J[Clinical Care Tips]
    
    G --> K[PDF/Email Report Generation]
    K --> L[Patient History Memory]
```

---

## 🚀 Innovation: The "Google Solution"

### 🎙️ 1. Conversational AI
We've replaced static forms with a **Real-Time Doctor-Patient Dialogue**.
- **The Tech:** Gemini Live API & Google AI Studio.
- **Outcome:** The AI understands symptoms via voice/text, generates logical follow-up questions, and maintains a natural consultation flow.

### 🧠 2. Severity & Medical Reasoning
Trust is built on explanation.
- **The Tech:** Gemini Reasoning Engine.
- **Outcome:** SymptomSage assigns risk scores (**Emergency | High | Medium | Low**) and—most importantly—**explains why**, providing traceable logic for its guidance.

### 📋 3. Smart Report Generation
Actionable data is better than general advice.
- **The Tech:** Gemini & Cloud Run.
- **Outcome:** Converts voice conversations into structured clinical reports, including recommended tests and immediate precautions.

### 📍 4. Location-Based Guidance
Closing the loop between AI and the real world.
- **The Tech:** Google Maps API & GCP Infrastructure.
- **Outcome:** When high-risk symptoms are detected, the system immediately fetches nearby hospitals, doctors, and labs.

### 📡 5. Low Network & Offline Support
Healthcare for the "Next Billion" users.
- **The Tech:** Optimized prompt strategy & Offline Expert System.
- **Outcome:** Works during travel, in rural areas, or during emergencies where data is unstable.

---

## 🏗️ Deployment & Cloud Architecture
We use a **Fully Serverless** architecture to ensure zero maintenance and infinite scalability.

- **Google Cloud Run:** Hosts our containerized Backend and Frontend services.
- **Cloud Build:** Automates our CI/CD pipeline from GitHub to Production.
- **GCP Credits:** Powerfully utilized to host high-performance APIs and AI calls efficiently.

---

## 🔮 Advanced Capabilities
- 👁️ **Multimodal Analysis:** Understands medical images (rashes, wounds) alongside text history.
- 📈 **Long-Term Memory:** Learns from previous health reports to make future conversations more personalized and accurate.
- 🎯 **UI Rendering:** Uses structured JSON output from Gemini to render a clean, professional dashboard.

---

## 🏆 USP: Why SymptomSage?
**"A Google-powered, real-time conversational health assistant that guides users to the right medical action — fast, explainable, and reliable even with low internet."**

---

## 🎯 Hackathon Abstract & Pitch Kit

### 1) Project Understanding (Simple Explanation)
SymptomSage AI is an **AI-powered first-response health assistant** that helps users understand symptom urgency before they reach a doctor.  
It combines:
- **Real-time conversation** (voice/text triage)
- **Risk-based reasoning** (Emergency/High/Medium/Low)
- **Medical image support** (for visible symptoms)
- **Hospital discovery** (nearby care options)
- **Report generation** (download/email summary)
- **Memory of past sessions** (better follow-up guidance)
- **Low-network/offline fallback** (for reliability in difficult conditions)

### 2) Hackathon Abstract (Ready to Use)
**Abstract:**  
SymptomSage AI is a conversational medical triage assistant designed to reduce delays in early health guidance. Instead of static symptom forms, it enables natural dialogue through voice and text, asks clinically relevant follow-up questions, and classifies urgency into explainable risk tiers. The platform combines Gemini-powered reasoning, multimodal analysis for symptom images, and location-aware care recommendations to route users toward the right next step faster. To improve accessibility, SymptomSage also supports low-network/offline assessment pathways. By generating structured consultation summaries and preserving contextual memory across sessions, the system provides continuity, clarity, and faster decision support for everyday users and underserved regions.

### 3) 60-Second Pitch Script
"Healthcare delays often start before patients even reach a clinic. People don’t know if their symptoms are urgent, and most apps are form-heavy or fail in weak internet areas.  
SymptomSage AI solves this with a real-time conversational triage assistant. It listens, asks follow-up questions like a first-line medical screener, explains risk levels, and instantly suggests next steps. For high-risk cases, it can guide users to nearby hospitals.  
What makes us different is multimodal and resilient care: voice/text, image-based analysis, memory-driven continuity, and offline-capable assessment logic.  
SymptomSage AI acts as an intelligent bridge between symptom confusion and timely medical action." 

### 4) Differentiator Ideas for Further Development
1. **Character AI Medical Guide (Your Idea)**  
   Replace/augment the current voice flow with an expressive AI character (doctor-like avatar) that talks naturally, responds in real time, and adapts tone based on case severity for stronger trust and engagement.
2. **Multilingual Triage Layer**  
   Add seamless language switching + regional symptom phrasing for broader adoption in diverse communities.
3. **Explainable Risk Breakdown**  
   Visual "why this risk score" panel (symptoms, red flags, confidence) to improve user trust and clinical transparency.
4. **Medication Interaction Warnings**  
   Detect user-mentioned medicines and flag known interaction risks during triage.
5. **Recovery Timeline + Smart Follow-ups**  
   Generate expected recovery checkpoints and notify when escalation is needed.
6. **Anonymous Case Pattern Insights**  
   Show outcomes from similar anonymized symptom profiles to improve decision confidence.

### 5) Why Character AI Is a Strong Hackathon Upgrade
- **Human-like communication** improves comfort during health anxiety moments.
- **Demo wow-factor** for judges while still tied to real utility.
- **Natural fit** with existing real-time conversational architecture.
- **Better onboarding** for non-technical or elderly users via a face-to-face style interaction.

---

## 🛠️ Tech Highlights
- **AI Engine:** Google Gemini 2.0 Flash (Exp)
- **Voice System:** WebRTC / Live Audio Streaming
- **Maps:** Google Maps Places SDK
- **Backend:** Node.js Express on Cloud Run
- **Frontend:** React 19 / Vite / Tailwind
- **Infrastructure:** Docker / GCP Cloud Build

---

## 📂 Project Structure
- `/components`: UI Layer (Dashboard, Voice Triage, Image Analysis)
- `/server`: Node.js Backend for Email & GCP integration
- `/utils`: AI orchestration and Offline Engine logic
- `/views`: Specialized view containers
- `/Dockerfile`: Consolidated multi-stage container build

<div align="center">
  <sub>Made for the Google AI Hackathon 2024</sub>
</div>
