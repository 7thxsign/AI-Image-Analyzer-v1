const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const previewContainer = document.getElementById('preview-container');
const imagePreview = document.getElementById('image-preview');
const analyzeBtn = document.getElementById('analyze-btn');
const resetBtn = document.getElementById('reset-btn');
const loadingIndicator = document.getElementById('loading-indicator');
const resultsContainer = document.getElementById('results-container');
const summaryText = document.getElementById('summary-text');
const labelsContainer = document.getElementById('labels-container');
const objectsGrid = document.getElementById('objects-grid');
const errorMessage = document.getElementById('error-message');

// URL Input Elements
const tabUpload = document.getElementById('tab-upload');
const tabUrl = document.getElementById('tab-url');
const urlInputContainer = document.getElementById('url-input-container');
const imageUrlInput = document.getElementById('image-url');
const urlSubmitBtn = document.getElementById('url-submit-btn');

let currentFile = null;
let currentMode = 'upload'; // 'upload' or 'url'

// Event Listeners
dropZone.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', handleFileSelect);
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone.addEventListener('drop', handleDrop);
resetBtn.addEventListener('click', resetUI);
analyzeBtn.addEventListener('click', () => analyzeImage()); // wrapper to pass no args

// Tab Switching
tabUpload.addEventListener('click', () => switchTab('upload'));
tabUrl.addEventListener('click', () => switchTab('url'));

// URL Submit
urlSubmitBtn.addEventListener('click', () => {
    const url = imageUrlInput.value.trim();
    if (url) {
        analyzeImage(url);
    } else {
        showError('Please enter a valid URL');
    }
});

function switchTab(mode) {
    currentMode = mode;
    if (mode === 'upload') {
        tabUpload.classList.add('active');
        tabUrl.classList.remove('active');
        dropZone.classList.remove('hidden');
        urlInputContainer.classList.add('hidden');
    } else {
        tabUpload.classList.remove('active');
        tabUrl.classList.add('active');
        dropZone.classList.add('hidden');
        urlInputContainer.classList.remove('hidden');
    }
    resultsContainer.classList.add('hidden');
    errorMessage.classList.add('hidden');
    previewContainer.classList.add('hidden'); // Hide preview when switching tabs
    document.querySelector('.input-tabs').classList.remove('hidden'); // Ensure tabs are visible
    currentFile = null; // Clear current file when switching tabs
    fileInput.value = ''; // Clear file input
    imageUrlInput.value = ''; // Clear URL input
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) handleFile(file);
}

function handleDrop(e) {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
}

function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        showError('Please select a valid image file.');
        return;
    }

    currentFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
        imagePreview.src = e.target.result;
        dropZone.classList.add('hidden');
        urlInputContainer.classList.add('hidden'); // Hide URL input if active
        // Hide tabs during preview
        document.querySelector('.input-tabs').classList.add('hidden');

        previewContainer.classList.remove('hidden');
        resultsContainer.classList.add('hidden'); // Hide previous results
    };
    reader.readAsDataURL(file);
}

async function analyzeImage(url = null) {
    if (!currentFile && !url) return;

    showLoading(true);
    resultsContainer.classList.add('hidden');

    let body;
    let headers = {};

    if (url) {
        body = JSON.stringify({ imageUrl: url });
        headers = { 'Content-Type': 'application/json' };
    } else {
        const formData = new FormData();
        formData.append('image', currentFile);
        body = formData;
    }

    try {
        const response = await fetch('http://localhost:5000/analyze', {
            method: 'POST',
            headers: headers,
            body: body
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Analysis failed');
        }

        displayResults(data);

        // If URL, show it in preview (if valid)
        if (url) {
            imagePreview.src = url;
            urlInputContainer.classList.add('hidden');
            document.querySelector('.input-tabs').classList.add('hidden');
            previewContainer.classList.remove('hidden');
        }

    } catch (err) {
        showError(err.message);
    } finally {
        showLoading(false);
    }
}

function displayResults(data) {
    // structured response expected: { summary: "", objects: [], labels: [] }
    summaryText.textContent = data.summary || "No summary available.";

    // Labels
    labelsContainer.innerHTML = '';
    if (data.labels) {
        data.labels.forEach(label => {
            const tag = document.createElement('div');
            tag.className = 'tag';
            tag.textContent = label;
            labelsContainer.appendChild(tag);
        });
    }

    // Objects
    objectsGrid.innerHTML = '';
    if (data.objects && data.objects.length > 0) {
        data.objects.forEach(obj => {
            const card = document.createElement('div');
            card.className = 'object-card';

            const confidenceClass = obj.confidence > 0.8 ? 'confidence-high' : 'confidence-med';
            const confidencePercent = Math.round(obj.confidence * 100);

            card.innerHTML = `
                <div class="object-header">
                    <span class="object-name">${obj.label}</span>
                    <span class="confidence-score ${confidenceClass}">${confidencePercent}%</span>
                </div>
            `;
            objectsGrid.appendChild(card);
        });
    } else {
        objectsGrid.innerHTML = '<p style="color: var(--text-secondary); grid-column: 1/-1; text-align: center;">No high-confidence objects detected.</p>';
    }

    resultsContainer.classList.remove('hidden');
}

function resetUI() {
    currentFile = null;
    fileInput.value = '';
    imageUrlInput.value = '';

    // Show tabs again
    document.querySelector('.input-tabs').classList.remove('hidden');

    // Reset to current mode state
    if (currentMode === 'upload') {
        dropZone.classList.remove('hidden');
        urlInputContainer.classList.add('hidden');
    } else {
        dropZone.classList.add('hidden');
        urlInputContainer.classList.remove('hidden');
    }

    previewContainer.classList.add('hidden');
    resultsContainer.classList.add('hidden');
    errorMessage.classList.add('hidden');
}

function showLoading(isLoading) {
    if (isLoading) {
        loadingIndicator.classList.remove('hidden');
        analyzeBtn.disabled = true;
        analyzeBtn.style.opacity = '0.7';
    } else {
        loadingIndicator.classList.add('hidden');
        analyzeBtn.disabled = false;
        analyzeBtn.style.opacity = '1';
    }
}

function showError(msg) {
    errorMessage.textContent = msg;
    errorMessage.classList.remove('hidden');
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 5000);
}
