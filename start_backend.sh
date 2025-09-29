#!/bin/bash

# Start the Flask backend for the Videoset Subset Creator

echo "Starting Flask backend..."
echo "Make sure you have the requirements installed:"
echo "  pip install -r requirements.txt"
echo ""

# Check if Python is available
if ! command -v python3 &> /dev/null; then
    echo "Error: python3 is not installed or not in PATH"
    exit 1
fi

# Check if requirements are installed
if ! python3 -c "import flask, flask_cors" 2>/dev/null; then
    echo "Installing requirements..."
    pip install -r requirements.txt
fi

# Start the backend
echo "Starting backend on http://localhost:5000"
python3 backend.py
