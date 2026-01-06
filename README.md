# ChromaVibe

![Project Status](https://img.shields.io/badge/status-active-success?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)
![Version](https://img.shields.io/badge/version-1.0.0-blueviolet?style=for-the-badge)

ChromaVibe is a real-time chat application that integrates Natural Language Processing (NLP) to analyze message sentiment instantly. The application dynamically adjusts the user interface (color schemes and animations) based on the detected emotion of the conversation.

---

## Technology Stack

**Monorepo & Core**
<br>
![Turborepo](https://img.shields.io/badge/Turborepo-EF4444?style=for-the-badge&logo=turborepo&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

**Frontend**
<br>
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

**Backend**
<br>
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/redis-%23DD0031.svg?style=for-the-badge&logo=redis&logoColor=white)

**AI Service**
<br>
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)

---

## Project Architecture

The project follows a **Modular Monorepo** architecture designed for scalability and separation of concerns.

* **Frontend (`apps/web`):** A Next.js application handling the user interface and rendering real-time visual effects (bounce, shake, glow) based on sentiment data.
* **Backend (`apps/api`):** A NestJS core server managing WebSocket connections, User Authentication, and Message persistence.
* **AI Service (`apps/ai-service`):** A standalone Python microservice processing text semantics and returning sentiment classification + confidence score.

## Directory Structure

```text
chromavibe/
├── apps/
│   ├── web/                # Next.js Frontend
│   │   ├── src/components  # UI Components (Chat bubbles)
│   │   └── src/hooks       # Socket.io hooks
│   │
│   ├── api/                # NestJS Backend
│   │   ├── src/modules     # Auth, Chat, Sentiment modules
│   │   └── src/gateways    # WebSocket Gateway
│   │
│   └── ai-service/         # Python FastAPI
│       ├── main.py         # Entry point
│       └── requirements.txt
│
├── packages/
│   ├── types/              # Shared TypeScript Interfaces (DTOs)
│   └── config/             # Shared Configurations
│
├── turbo.json              # Pipeline config
└── package.json            # Root dependencies

```

## Installation & Setup

Ensure you have **Node.js (v18+)**, **pnpm**, and **Python (v3.8+)** installed.

### 1. Clone & Install

```bash
git clone [https://github.com/Reriiii/chromavibe.git](https://github.com/Reriiii/chromavibe.git)
cd chromavibe

pnpm install

```

### 2. Setup AI Service

If the automated script doesn't trigger, setup Python manually:

```bash
cd apps/ai-service
pip install -r requirements.txt

```

### 3. Start Development

Run the entire stack (Frontend + Backend + AI) with one command:

```bash
pnpm dev

```

| Service | Local URL | Status |
| --- | --- | --- |
| **Web App** | `http://localhost:3000` | Active |
| **API Server** | `http://localhost:3001` | Active |
| **AI Swagger** | `http://localhost:8000/docs` | Active |

## Data Flow & Contracts

### Sentiment Mapping logic

The frontend renders UI elements based on the following mapping logic:

| Emotion | Hex Color | Visual Effect |
| --- | --- | --- |
| **Joy** | `#FFD700` | Bounce / Glow |
| **Anger** | `#FF0000` | Shake / Bold |
| **Sadness** | `#537895` | Fade In / Muted |
| **Fear** | `#4B0082` | Tremble |
| **Neutral** | `#E0E0E0` | None |

### Internal API Contract

Communication between Node.js Backend and Python AI Service.

**Endpoint:** `POST http://ai-service:8000/predict`

**Request:**

```json
{
  "text": "I am so excited about this!"
}

```

**Response:**

```json
{
  "label": "joy",
  "score": 0.98,
  "hexColor": "#FFD700"
}

```

## License

This project is licensed under the MIT License.
