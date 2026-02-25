# STRIDE Security Analyzer

AI-powered security threat modeling system that analyzes software architecture diagrams using OpenAI's GPT-4 Vision API and the STRIDE methodology.

## Features

- 🎯 **STRIDE Analysis**: Comprehensive threat identification across all six STRIDE categories
  - **S**poofing
  - **T**ampering
  - **R**epudiation
  - **I**nformation Disclosure
  - **D**enial of Service
  - **E**levation of Privilege

- 🖼️ **Image Upload**: Drag-and-drop interface for architecture diagrams
- 🤖 **AI-Powered**: Uses GPT-4 Vision to analyze diagrams intelligently
- 📊 **Structured Reports**: Categorized threats with severity ratings and mitigation recommendations
- 💅 **Modern UI**: Clean, responsive React interface with TailwindCSS

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key with GPT-4 Vision access

## Setup Instructions

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Configure Backend Environment

Create a `.env` file in the `backend` folder:

```bash
cd backend
# On Windows PowerShell:
copy .env.example .env

# On Windows CMD:
copy .env.example .env

# On macOS/Linux:
cp .env.example .env
```

Edit the `.env` file and add your OpenAI API key:

```
OPENAI_API_KEY=sk-proj-your-actual-api-key-here
PORT=3001
```

**Important**: Replace `sk-proj-your-actual-api-key-here` with your actual OpenAI API key from https://platform.openai.com/api-keys

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm start
```

The backend will run on `http://localhost:3001`

### Start Frontend (in a new terminal)

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

1. Open your browser to `http://localhost:3000`
2. Upload a software architecture diagram (PNG or JPG format)
3. Wait for the AI analysis to complete
4. Review the STRIDE security report with identified threats, affected components, and mitigation recommendations

## Architecture

```
fiap-hackaton/
├── backend/                # Node.js/Express API
│   ├── routes/            # API routes
│   ├── services/          # Business logic (STRIDE analyzer)
│   ├── server.js          # Express server
│   └── package.json
│
├── frontend/              # React application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── services/     # API client
│   │   ├── App.jsx       # Main app component
│   │   └── main.jsx      # Entry point
│   └── package.json
│
└── README.md
```

## Tech Stack

### Backend
- Express.js - Web framework
- Multer - File upload handling
- OpenAI SDK - GPT-4 Vision API integration
- CORS - Cross-origin resource sharing

### Frontend
- React - UI framework
- Vite - Build tool
- TailwindCSS - Styling
- Axios - HTTP client
- Lucide React - Icons

## API Endpoints

### POST `/api/analyze`
Analyzes an uploaded architecture diagram

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: `diagram` (image file)

**Response:**
```json
{
  "success": true,
  "analysis": {
    "summary": "Overview of the architecture",
    "threats": [
      {
        "category": "Spoofing",
        "threat": "Description of the threat",
        "affectedComponents": ["Component1", "Component2"],
        "severity": "High",
        "mitigation": "Recommended mitigation"
      }
    ]
  }
}
```

## Troubleshooting

### Backend not starting
- Ensure your OpenAI API key is correctly set in `.env`
- Check that port 3001 is not already in use
- Verify all dependencies are installed: `npm install`

### Frontend can't connect to backend
- Ensure the backend is running on port 3001
- Check CORS settings if accessing from a different domain

### OpenAI API errors
- Verify your API key is valid
- Ensure your OpenAI account has billing set up
- Check that you have access to GPT-4 Vision model

## License

MIT
