import os
import joblib
import numpy as np
import pandas as pd
import logging
import json
import sys

# Set up logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

class DiseasePredictor:
    def __init__(self, model_path=None, mlb_path=None):
        """
        Initialize the disease predictor with trained model and MultiLabelBinarizer
        """
        # Set default paths if not provided
        if model_path is None:
            model_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 
                                      'disease_prediction_model.pkl')
        if mlb_path is None:
            mlb_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 
                                    'symptom_mlb.pkl')
        
        # Check if files exist
        if not os.path.exists(model_path):
            logger.error(f"Model file not found at {model_path}")
            raise FileNotFoundError(f"Model file not found at {model_path}")
        
        if not os.path.exists(mlb_path):
            logger.error(f"MultiLabelBinarizer file not found at {mlb_path}")
            raise FileNotFoundError(f"MultiLabelBinarizer file not found at {mlb_path}")
        
        # Load model and MultiLabelBinarizer
        try:
            logger.info(f"Loading model from {model_path}")
            self.model = joblib.load(model_path)
            logger.info("Model loaded successfully")
            
            logger.info(f"Loading MultiLabelBinarizer from {mlb_path}")
            self.mlb = joblib.load(mlb_path)
            logger.info("MultiLabelBinarizer loaded successfully")
            
            # Load disease information
            self.disease_info = self._load_disease_info()
            logger.info("Disease information loaded successfully")
            
            logger.info("Disease predictor initialized successfully")
        except Exception as e:
            logger.error(f"Error initializing disease predictor: {e}", exc_info=True)
            raise RuntimeError(f"Failed to initialize disease predictor: {e}")
        
    def _load_disease_info(self):
        """
        Load disease information (precautions, when to see doctor)
        In a real application, this would come from a database
        """
        # Define disease information
        disease_info = {
            'Common Cold': {
                'precautions': [
                    'Rest and stay hydrated',
                    'Use over-the-counter cold medications',
                    'Use a humidifier or take a hot shower to ease congestion',
                    'Wash hands frequently to prevent spreading'
                ],
                'when_to_see_doctor': 'If symptoms persist for more than 10 days, or if you have a high fever, severe sore throat, or earache'
            },
            'Influenza': {
                'precautions': [
                    'Rest and stay hydrated',
                    'Take fever reducers like acetaminophen or ibuprofen',
                    'Avoid contact with others to prevent spreading',
                    'Consider antiviral medications if prescribed by a doctor'
                ],
                'when_to_see_doctor': 'If you have difficulty breathing, chest pain, persistent high fever, or if you are in a high-risk group (elderly, pregnant, or immunocompromised)'
            },
            'Pneumonia': {
                'precautions': [
                    'Get plenty of rest',
                    'Stay hydrated',
                    'Take medication as prescribed by your doctor',
                    'Use a humidifier to ease breathing'
                ],
                'when_to_see_doctor': 'Immediately if you have difficulty breathing, chest pain, persistent high fever, or if symptoms worsen after initial improvement'
            },
            'Bronchitis': {
                'precautions': [
                    'Rest and stay hydrated',
                    'Use a humidifier to ease breathing',
                    'Avoid smoke and air pollutants',
                    'Take over-the-counter pain relievers for discomfort'
                ],
                'when_to_see_doctor': 'If you have a fever above 100.4°F, cough with bloody mucus, shortness of breath, or symptoms that last more than 3 weeks'
            },
            'Asthma': {
                'precautions': [
                    'Avoid known triggers',
                    'Take prescribed medications regularly',
                    'Monitor your breathing',
                    'Keep rescue inhaler available'
                ],
                'when_to_see_doctor': 'If you have severe shortness of breath, difficulty speaking, blue lips or fingernails, or if symptoms don\'t improve with rescue inhaler'
            },
            'Tuberculosis': {
                'precautions': [
                    'Take all prescribed medications',
                    'Cover your mouth when coughing',
                    'Ventilate rooms',
                    'Avoid close contact until no longer contagious'
                ],
                'when_to_see_doctor': 'Immediately if you suspect tuberculosis, as it requires professional diagnosis and treatment'
            },
            'Sinusitis': {
                'precautions': [
                    'Apply warm compresses to the face',
                    'Use a humidifier',
                    'Rinse nasal passages with saline solution',
                    'Rest and stay hydrated'
                ],
                'when_to_see_doctor': 'If symptoms last more than 10 days, if you have a high fever, or if symptoms worsen after initial improvement'
            },
            'Gastroenteritis': {
                'precautions': [
                    'Stay hydrated with clear fluids',
                    'Eat bland, easy-to-digest foods',
                    'Avoid dairy, caffeine, and fatty foods',
                    'Rest and gradually return to normal diet'
                ],
                'when_to_see_doctor': 'If you have signs of dehydration, bloody diarrhea, severe abdominal pain, or symptoms that last more than a few days'
            }
        }
        
        # For diseases not in our predefined list, provide generic advice
        default_info = {
            'precautions': [
                'Rest and stay hydrated',
                'Monitor your symptoms',
                'Avoid activities that worsen symptoms',
                'Consider over-the-counter medications for symptom relief'
            ],
            'when_to_see_doctor': 'If symptoms persist or worsen, or if you are concerned about your condition'
        }
        
        return disease_info, default_info
    
    def predict(self, symptoms):
        """
        Predict diseases based on input symptoms
        
        Args:
            symptoms (list): List of symptom strings
        
        Returns:
            dict: Prediction results with disease names, probabilities, and medical advice
        """
        try:
            # Convert symptoms to lowercase for consistency
            symptoms = [s.lower().strip() for s in symptoms if s]
            
            # Check if any of the symptoms are not in our training data
            known_symptoms = set(self.mlb.classes_)
            unknown_symptoms = [s for s in symptoms if s not in known_symptoms]
            if unknown_symptoms:
                logger.warning(f"Unknown symptoms: {unknown_symptoms}")
            
            # Filter to only include known symptoms
            valid_symptoms = [s for s in symptoms if s in known_symptoms]
            
            if not valid_symptoms:
                logger.warning("No valid symptoms provided")
                return {
                    "error": "No valid symptoms provided. Please check your input.",
                    "unknown_symptoms": unknown_symptoms
                }
            
            # Transform symptoms to binary vector
            symptom_vector = self.mlb.transform([valid_symptoms])
            
            # Make prediction
            prediction_proba = self.model.predict_proba(symptom_vector)[0]
            
            # Get top 3 predictions with probabilities
            top_indices = prediction_proba.argsort()[-3:][::-1]
            classes = self.model.classes_
            
            # Prepare results
            disease_info, default_info = self.disease_info
            results = []
            
            for idx in top_indices:
                disease = classes[idx]
                probability = prediction_proba[idx]
                
                # Skip diseases with very low probability
                if probability < 0.05:
                    continue
                
                # Get disease information
                info = disease_info.get(disease, default_info)
                
                results.append({
                    "disease": disease,
                    "probability": float(probability),
                    "precautions": info["precautions"],
                    "when_to_see_doctor": info["when_to_see_doctor"]
                })
            
            return {
                "predictions": results,
                "symptoms": valid_symptoms,
                "unknown_symptoms": unknown_symptoms
            }
            
        except Exception as e:
            logger.error(f"Error making prediction: {e}")
            return {"error": str(e)}

def main():
    """
    Main function to handle command line prediction requests
    """
    # Initialize predictor
    predictor = DiseasePredictor()
    
    # Check if we're being asked to return the list of symptoms
    if len(sys.argv) > 1 and sys.argv[1] == '--get-symptoms':
        # Return the list of symptoms
        symptoms_list = sorted(list(predictor.mlb.classes_))
        result = {
            "symptoms": symptoms_list
        }
        print(json.dumps(result, indent=2))
        return
    
    if len(sys.argv) < 2:
        print("Usage: python predict.py 'symptom1,symptom2,symptom3,...'")
        return
    
    # Parse symptoms from command line
    symptom_str = sys.argv[1]
    symptoms = [s.strip() for s in symptom_str.split(',')]
    
    # Make prediction
    result = predictor.predict(symptoms)
    
    # Print result as JSON
    print(json.dumps(result, indent=2))

if __name__ == "__main__":
    main()
