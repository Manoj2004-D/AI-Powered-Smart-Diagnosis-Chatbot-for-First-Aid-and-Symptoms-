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
sys.path.append(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'model'))

from predict import DiseasePredictor

# Initialize the disease predictor
try:
    model_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'model')
    model_path = os.path.join(model_dir, 'disease_prediction_model.pkl')
    mlb_path = os.path.join(model_dir, 'symptom_mlb.pkl')
    
    predictor = DiseasePredictor(model_path=model_path, mlb_path=mlb_path)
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

@app.route('/api/symptoms', methods=['GET'])
def get_symptoms():
    try:
        logger.info("Fetching symptoms list")
        # Get all symptoms from the MultiLabelBinarizer
        symptoms = list(predictor.mlb.classes_)
        logger.info(f"Found {len(symptoms)} symptoms")
        
        # Add CORS headers to allow cross-origin requests
        response = jsonify({
            'success': True,
            'symptoms': symptoms
        })
        response.headers.add('Access-Control-Allow-Origin', '*')
        return response
        
    except Exception as e:
        logger.error(f"Error fetching symptoms: {e}", exc_info=True)
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'message': 'API is running'
    })

@app.errorhandler(500)
def handle_500_error(e):
    logger.error(f"Internal server error: {str(e)}", exc_info=True)
    return jsonify({
        'success': False,
        'error': 'Internal server error. Please check the server logs for details.'
    }), 500

if __name__ == '__main__':
    logger.info("Starting Flask server")
    app.run(debug=True, host='0.0.0.0', port=5000)
