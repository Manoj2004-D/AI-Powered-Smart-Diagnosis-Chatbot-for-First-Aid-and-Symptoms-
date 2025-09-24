from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import sys
import os
import logging
from pathlib import Path

# Set up logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('server.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Add the model directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from model.predict import DiseasePredictor

# Initialize the disease predictor
try:
    predictor = DiseasePredictor()
    logger.info("Disease predictor initialized successfully")
except Exception as e:
    logger.error(f"Failed to initialize disease predictor: {e}", exc_info=True)
    raise

@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        logger.info("Received prediction request")
        data = request.get_json()
        
        if not data:
            logger.error("No JSON data received")
            return jsonify({
                'success': False,
                'error': 'No JSON data received'
            }), 400
            
        symptoms = data.get('symptoms', [])
        
        if not symptoms:
            logger.error("No symptoms provided")
            return jsonify({
                'success': False,
                'error': 'No symptoms provided'
            }), 400
            
        logger.info(f"Predicting for symptoms: {symptoms}")
        result = predictor.predict(symptoms)
        logger.info(f"Prediction result: {result}")
        
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Error during prediction: {e}", exc_info=True)
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/diseases', methods=['GET'])
def get_diseases():
    try:
        logger.info("Fetching diseases list")
        # Load disease information
        with open('model/symptom_mapping.json', 'r') as f:
            symptom_mapping = json.load(f)
            
        # Get unique diseases from symptom mapping
        diseases = list(set(symptom_mapping['symptom_to_index'].keys()))
        logger.info(f"Found {len(diseases)} diseases")
        
        return jsonify({
            'success': True,
            'diseases': diseases
        })
        
    except Exception as e:
        logger.error(f"Error fetching diseases: {e}", exc_info=True)
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/symptoms', methods=['GET'])
def get_symptoms():
    try:
        logger.info("Fetching symptoms list")
        # Load symptom mapping
        with open('model/symptom_mapping.json', 'r') as f:
            symptom_mapping = json.load(f)
            
        # Get all symptoms
        symptoms = list(symptom_mapping['symptom_to_index'].keys())
        logger.info(f"Found {len(symptoms)} symptoms")
        
        return jsonify({
            'success': True,
            'symptoms': symptoms
        })
        
    except Exception as e:
        logger.error(f"Error fetching symptoms: {e}", exc_info=True)
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.errorhandler(500)
def handle_500_error(e):
    logger.error(f"Internal server error: {str(e)}", exc_info=True)
    return jsonify({
        'success': False,
        'error': 'Internal server error. Please check the server logs for details.'
    }), 500

if __name__ == '__main__':
    logger.info("Starting Flask server")
    app.run(debug=True, port=5000)
