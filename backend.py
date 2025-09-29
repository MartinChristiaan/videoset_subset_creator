
import json
import os
from typing import Any, Dict, List

from flask import Flask, jsonify, request
from flask_cors import CORS

# Try to import vset_utils, fallback to mock data if not available
from vset_utils.vset_select import get_videosets

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Configuration
SUBSETS_FILE = "subsets.json"
MOCK_VIDEOSETS = {
	"set1": ["cam1", "cam2", "cam3"],
	"set2": ["north_1", "north_2"],
	"set3": ["alpha", "beta", "gamma"],
}

def get_videosets_data() -> Dict[str, List[str]]:
	"""Get videosets data from vset_utils or return mock data"""
	videosets = get_videosets()
	result = {}
	for name in videosets.names:
		result[name] = list(videosets[name].cameras)

	print(result)
	return result

def load_subsets() -> Dict[str, Dict[str, List[str]]]:
	"""Load subsets from JSON file"""
	if os.path.exists(SUBSETS_FILE):
		try:
			with open(SUBSETS_FILE, 'r') as f:
				return json.load(f)
		except (json.JSONDecodeError, IOError) as e:
			print(f"Error loading subsets file: {e}")
			return {}
	else:
		# Return default subsets if file doesn't exist
		return {
			"morning_run": {
				"set1": ["cam1", "cam2"],
				"set3": ["alpha"]
			},
			"night_check": {
				"set2": ["north_1"]
			}
		}

def save_subsets(subsets: Dict[str, Dict[str, List[str]]]) -> bool:
	"""Save subsets to JSON file"""
	try:
		with open(SUBSETS_FILE, 'w') as f:
			json.dump(subsets, f, indent=2)
		return True
	except IOError as e:
		print(f"Error saving subsets file: {e}")
		return False

@app.route('/api/videosets', methods=['GET'])
def get_videosets_endpoint():
	"""Get all available videosets and their cameras"""
	try:
		videosets = get_videosets_data()
		return jsonify({"videosets": videosets})
	except Exception as e:
		return jsonify({"error": str(e)}), 500

@app.route('/api/subsets', methods=['GET'])
def get_subsets():
	"""Get all saved subsets"""
	try:
		subsets = load_subsets()
		return jsonify({"subsets": subsets})
	except Exception as e:
		return jsonify({"error": str(e)}), 500

@app.route('/api/subsets', methods=['POST'])
def create_subset():
	"""Create a new subset"""
	try:
		data = request.get_json()
		if not data or 'name' not in data:
			return jsonify({"error": "Missing required field: name"}), 400

		name = data['name']
		cameras = data.get('cameras', {})

		subsets = load_subsets()
		subsets[name] = cameras

		if save_subsets(subsets):
			return jsonify({"message": "Subset created successfully", "subset": {name: cameras}})
		else:
			return jsonify({"error": "Failed to save subset"}), 500

	except Exception as e:
		return jsonify({"error": str(e)}), 500

@app.route('/api/subsets/<subset_name>', methods=['PUT'])
def update_subset(subset_name: str):
	"""Update an existing subset"""
	try:
		data = request.get_json()
		if not data or 'cameras' not in data:
			return jsonify({"error": "Missing required field: cameras"}), 400

		cameras = data['cameras']

		subsets = load_subsets()
		if subset_name not in subsets:
			return jsonify({"error": "Subset not found"}), 404

		subsets[subset_name] = cameras

		if save_subsets(subsets):
			return jsonify({"message": "Subset updated successfully", "subset": {subset_name: cameras}})
		else:
			return jsonify({"error": "Failed to save subset"}), 500

	except Exception as e:
		return jsonify({"error": str(e)}), 500

@app.route('/api/subsets/<subset_name>', methods=['DELETE'])
def delete_subset(subset_name: str):
	"""Delete a subset"""
	try:
		subsets = load_subsets()
		if subset_name not in subsets:
			return jsonify({"error": "Subset not found"}), 404

		del subsets[subset_name]

		if save_subsets(subsets):
			return jsonify({"message": "Subset deleted successfully"})
		else:
			return jsonify({"error": "Failed to save changes"}), 500

	except Exception as e:
		return jsonify({"error": str(e)}), 500

@app.route('/api/subsets/<old_name>/rename', methods=['PUT'])
def rename_subset(old_name: str):
	"""Rename a subset"""
	try:
		data = request.get_json()
		if not data or 'new_name' not in data:
			return jsonify({"error": "Missing required field: new_name"}), 400

		new_name = data['new_name']

		subsets = load_subsets()
		if old_name not in subsets:
			return jsonify({"error": "Subset not found"}), 404

		if new_name in subsets:
			return jsonify({"error": "Subset with new name already exists"}), 400

		# Copy the subset data to the new name and delete the old one
		subsets[new_name] = subsets[old_name]
		del subsets[old_name]

		if save_subsets(subsets):
			return jsonify({"message": "Subset renamed successfully", "subset": {new_name: subsets[new_name]}})
		else:
			return jsonify({"error": "Failed to save changes"}), 500

	except Exception as e:
		return jsonify({"error": str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
	"""Health check endpoint"""
	return jsonify({
		"status": "healthy",
	})

if __name__ == '__main__':
	print(f"Starting Flask backend...")
	print(f"Subsets file: {SUBSETS_FILE}")
	app.run(debug=True, host='0.0.0.0', port=5000)
