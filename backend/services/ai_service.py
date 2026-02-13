import os
import base64
import json
import logging
from openai import AzureOpenAI

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def get_ai_client():
    return AzureOpenAI(
        azure_endpoint=os.getenv("AZURE_OPENAI_ENDPOINT"),
        api_key=os.getenv("AZURE_OPENAI_API_KEY"),
        api_version=os.getenv("AZURE_OPENAI_API_VERSION", "2024-02-15-preview")
    )

def analyze_image(image_file):
    """
    Analyzes an image using Azure OpenAI GPT-4o/GPT-5.2.
    """
    try:
        client = get_ai_client()
        deployment_name = os.getenv("AZURE_OPENAI_DEPLOYMENT_NAME")

        # Encode image to base64
        image_data = base64.b64encode(image_file.read()).decode('utf-8')
        image_file.seek(0)  # Reset pointer just in case

        prompt = """
        Analyze this image and return a JSON object with the following structure:
        {
            "summary": "A brief summary of the image content.",
            "objects": [
                {
                    "label": "Object Name",
                    "confidence": 0.95,
                    "box_2d": [x, y, w, h] // Optional: if applicable, otherwise omit
                }
            ],
            "labels": ["tag1", "tag2", "tag3"]
        }
        Only include objects with confidence > 0.5. ensure the output is valid JSON.
        """

        response = client.chat.completions.create(
            model=deployment_name,
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful AI assistant that analyzes images and returns structured JSON responses."
                },
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": prompt},
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:image/jpeg;base64,{image_data}"
                            }
                        }
                    ]
                }
            ],
            response_format={"type": "json_object"}
        )

        content = response.choices[0].message.content
        logger.info(f"Raw AI Response: {content}")
        
        parsed_content = json.loads(content)
        
        # Filter by confidence logic (redundant safeguard)
        if "objects" in parsed_content:
            parsed_content["objects"] = [
                obj for obj in parsed_content["objects"] 
                if obj.get("confidence", 0) >= 0.7
            ]

        return parsed_content

    except Exception as e:
        logger.error(f"Error calling Azure OpenAI: {e}")
        raise e
