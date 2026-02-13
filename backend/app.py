from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import sys

# Add current directory to path so imports work
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from services.ai_service import analyze_image
from utils.validators import validate_image
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

@app.route('/analyze', methods=['POST'])
def analyze():
    import requests
    from io import BytesIO

    file = None
    
    # Check if content type is JSON (URL submission)
    if request.is_json:
        data = request.get_json()
        image_url = data.get('imageUrl')
        
        if not image_url:
            return jsonify({"error": "No image URL provided"}), 400
            
        try:
            response = requests.get(image_url)
            response.raise_for_status()
            
            # Create file-like object
            file = BytesIO(response.content)
            # Set a filename for validation (extract from URL or default)
            file.filename = image_url.split('/')[-1] or "downloaded_image.jpg"
            if '.' not in file.filename:
                file.filename += ".jpg" # Default extension if missing
                
        except Exception as e:
            return jsonify({"error": f"Failed to download image: {str(e)}"}), 400

    # Check if it's a file upload (FormData)
    elif 'image' in request.files:
        file = request.files['image']
    
    else:
        return jsonify({"error": "No image file or URL provided"}), 400
    
    # Validate
    is_valid, message = validate_image(file)
    if not is_valid:
        return jsonify({"error": message}), 400

    try:
        # Pass the file object directly; the service handles reading/encoding
        result = analyze_image(file)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
