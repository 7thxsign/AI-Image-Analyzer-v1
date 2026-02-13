#AI Image Analyzer

This project is a web-based AI Image Analyzer application. It allows users to upload images or provide image URLs to be analyzed by an AI service.

## Project Structure

- **backend/**: Contains the Flask application and API logic.
  - `app.py`: Main entry point for the backend server.
  - `services/`: Contains logic for interacting with AI services.
  - `utils/`: Helper functions and validators.
- **frontend/**: Contains the user interface.
  - `index.html`: Main HTML file.
  - `script.js`: Frontend logic for handling uploads and API interactions.
  - `style.css`: Styles for the frontend.

## Prerequisites

- Python 3.8+
- An OpenAI API Key (or compatible AI service key)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <repository-directory>
```

### 2. Backend Setup

It is recommended to use a virtual environment.

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
```

Install the required dependencies:

```bash
pip install -r backend/requirements.txt
```

Create a `.env` file in the root directory (or inside `backend/` depending on your configuration) and add your API key:

```env
OPENAI_API_KEY=your_api_key_here
```

### 3. Running the Application

Start the backend server:

```bash
python backend/app.py
```

The server will start on `http://localhost:5000` by default.

### 4. Frontend Usage

Open `frontend/index.html` in your web browser. You can do this by dragging the file into a browser window or using a simple HTTP server (e.g., `python -m http.server` inside the frontend directory, though direct file access might work depending on browser security settings).

## Usage

1.  Open the web interface.
2.  Paste an image URL or upload an image file.
3.  Click "Analyze Image".
4.  View the analysis results.
