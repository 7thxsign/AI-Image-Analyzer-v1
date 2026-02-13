Project Title: AI Image Analyzer Web Application

Objective
Build a web-based Image Analyzer application that accepts an image, analyzes it using an Azure OpenAI GPT-5.2 deployment (with image input), and returns structured, validated results. The system must be robust, handle uncertainty, and produce clean outputs rather than raw API responses.

This project is not just about calling an API. The system must demonstrate proper engineering practices, including input validation, error handling, structured parsing, probabilistic decision-making, and responsible handling of uncertain AI outputs.

---

System Architecture

The system should be designed with three layers:

1. Frontend (Web UI)
2. Backend API (Flask or equivalent lightweight server)
3. Azure OpenAI Service (GPT-5.2 deployment with image input)

The flow should be:

User uploads image or provides image URL
→ Backend validates input
→ Backend sends image to Azure OpenAI
→ Backend parses and filters results
→ Backend returns structured JSON
→ Frontend displays results in a clean UI

---

Functional Requirements

Image Input Handling
The system must:

* Accept image uploads (mandatory)
* Optionally support image URLs
* Validate file format (JPEG, PNG, or WebP)
* Validate file size
* Reject invalid or unsupported files with clear user feedback

Binary Data Handling
The system must correctly:

* Read and process image binary data
* Convert or encode images into a format suitable for API transmission
* Ensure correct content handling before sending to the model

---

AI Analysis

The backend must:

* Send the image to a GPT-5.2 deployment in Azure OpenAI
* Prompt the model to return structured JSON only
* Request detection of objects, labels, and a short summary
* Require confidence scores for each detected object (values between 0 and 1)

The raw model response must never be shown directly to the user.

---

JSON Parsing

The system must:

* Parse the model’s structured response
* Extract detected objects, labels, and confidence scores
* Validate that the structure is correct before continuing
* Handle malformed or incomplete responses gracefully

---

Probabilistic Decision Logic

The system must:

* Apply a confidence threshold (for example, 0.7)
* Filter out results below the threshold
* Only present high-confidence detections to the user
* If no results meet the threshold, inform the user clearly

---

Uncertainty Handling

The system must:

* Recognize when analysis results are weak or uncertain
* Inform the user when no reliable objects are detected
* Encourage the user to upload another image when necessary
* Handle API timeouts, failures, or invalid responses gracefully
* Never crash or return unhandled exceptions to the frontend

---

Structured Output

The backend must return structured, validated output such as:

* List of detected objects
* Confidence values
* Summary
* Validation status or message

The system must not return:

* Raw API responses
* Unfiltered model outputs
* Unstructured text blobs

---

Frontend Requirements

The frontend should resemble a modern AI web application and include:

* Clean landing layout
* Image upload interface
* Image preview
* Loading indicator while processing
* Results displayed in a structured and readable format
* Confidence values clearly shown
* Error or uncertainty messages displayed cleanly

The UI should feel similar to typical AI SaaS tools, not a plain form page.

---

Non-Functional Requirements

The system should demonstrate:

* Clear separation of concerns
* Modular backend structure
* Clean API design
* Readable and maintainable code organization
* Environment variable usage for API keys
* Proper error handling and logging

---

Project Structure Expectations

The project should be organized with:

* A backend directory
* A frontend directory
* Configuration files
* Requirements or dependency file
* README describing architecture and usage

---

Deliverables

The completed system should allow a user to:

1. Upload an image
2. Wait while analysis runs
3. View structured, filtered, high-confidence results
4. Receive clear feedback if analysis is uncertain or fails

---

Important Constraints

* Do not return raw API responses to the UI.
* Always validate inputs before processing.
* Always filter outputs based on confidence scores.
* Always handle uncertainty responsibly.
* The system must be robust and production-style in design, not just a quick prototype.
