import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, StratifiedKFold
from sklearn.preprocessing import MultiLabelBinarizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, f1_score
from sklearn.utils.class_weight import compute_class_weight
import joblib
import os
import logging
from pathlib import Path
import json

# Set up logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('training.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

def load_data(file_path):
    """
    Load and preprocess the disease-symptoms dataset
    """
    logger.info(f"Loading data from {file_path}")
    try:
        # Read the CSV file
        data = pd.read_csv(file_path)
        
        # Clean the data
        data = data.dropna(subset=['disease'])  # Remove rows without disease
        data = data.fillna('')  # Replace NaN values with empty string
        
        # Convert all text to lowercase
        data = data.map(lambda x: str(x).lower().strip() if isinstance(x, str) else x)
        
        # Remove duplicates
        data = data.drop_duplicates()
        
        # Log dataset statistics
        logger.info(f"Loaded {len(data)} records")
        logger.info(f"Number of unique diseases: {data['disease'].nunique()}")
        
        # Check disease distribution
        disease_counts = data['disease'].value_counts()
        logger.info("\nDisease distribution:")
        logger.info(disease_counts.to_string())
        
        return data
    except Exception as e:
        logger.error(f"Error loading data: {e}", exc_info=True)
        raise

def preprocess_data(data):
    """
    Preprocess the dataset for training
    """
    logger.info("Preprocessing data")
    
    # Extract symptoms from each row
    symptoms_lists = []
    for _, row in data.iterrows():
        symptoms = []
        # Get all symptom columns (assuming they're the remaining columns after 'disease')
        for col in data.columns[1:]:  # Skip the first column (disease)
            if row[col].strip():  # Only add if not empty
                symptoms.append(row[col].strip())
        symptoms_lists.append(symptoms)
    
    # Get all unique symptoms
    all_symptoms = set()
    for symptoms in symptoms_lists:
        all_symptoms.update(symptoms)
    
    logger.info(f"Found {len(all_symptoms)} unique symptoms")
    logger.info(f"First 5 symptoms: {list(all_symptoms)[:5]}")
    
    # Create a MultiLabelBinarizer to convert symptom lists to binary vectors
    mlb = MultiLabelBinarizer()
    X = mlb.fit_transform(symptoms_lists)
    y = data['disease'].values
    
    # Calculate class weights to handle class imbalance
    unique_classes = np.unique(y)
    class_weights = compute_class_weight(
        class_weight='balanced',
        classes=unique_classes,
        y=y
    )
    class_weight_dict = dict(zip(unique_classes, class_weights))
    
    # Save symptom mapping for inference
    symptom_mapping = {
        'symptom_to_index': dict(zip(mlb.classes_, range(len(mlb.classes_)))),
        'index_to_symptom': dict(enumerate(mlb.classes_))
    }
    
    with open('symptom_mapping.json', 'w') as f:
        json.dump(symptom_mapping, f, indent=2)
    
    return X, y, mlb, class_weight_dict

def train_model(X, y, class_weight_dict):
    """
    Train a RandomForestClassifier with cross-validation
    """
    logger.info("Training model with cross-validation")
    
    # Set up cross-validation
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    
    # Initialize model with optimized parameters
    model = RandomForestClassifier(
        n_estimators=200,
        max_depth=20,
        min_samples_split=2,
        min_samples_leaf=1,
        max_features='sqrt',
        class_weight=class_weight_dict,
        random_state=42,
        n_jobs=-1
    )
    
    # Track metrics
    accuracies = []
    f1_scores = []
    
    # Perform cross-validation
    for fold, (train_idx, val_idx) in enumerate(cv.split(X, y), 1):
        X_train, X_val = X[train_idx], X[val_idx]
        y_train, y_val = y[train_idx], y[val_idx]
        
        # Train model
        model.fit(X_train, y_train)
        
        # Evaluate
        y_pred = model.predict(X_val)
        accuracy = accuracy_score(y_val, y_pred)
        f1 = f1_score(y_val, y_pred, average='weighted')
        
        accuracies.append(accuracy)
        f1_scores.append(f1)
        
        logger.info(f"\nFold {fold} results:")
        logger.info(f"Accuracy: {accuracy:.4f}")
        logger.info(f"Weighted F1 Score: {f1:.4f}")
        logger.info("\nClassification Report:")
        logger.info(classification_report(y_val, y_pred))
    
    # Calculate average metrics
    avg_accuracy = np.mean(accuracies)
    avg_f1 = np.mean(f1_scores)
    
    logger.info(f"\nAverage cross-validation results:")
    logger.info(f"Average Accuracy: {avg_accuracy:.4f}")
    logger.info(f"Average Weighted F1 Score: {avg_f1:.4f}")
    
    # Train final model on full dataset
    model.fit(X, y)
    
    return model

def save_model(model, mlb, output_dir):
    """
    Save the trained model and the MultiLabelBinarizer
    """
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
    
    model_path = os.path.join(output_dir, 'disease_prediction_model.pkl')
    mlb_path = os.path.join(output_dir, 'symptom_mlb.pkl')
    
    logger.info(f"Saving model to {model_path}")
    joblib.dump(model, model_path)
    
    logger.info(f"Saving MultiLabelBinarizer to {mlb_path}")
    joblib.dump(mlb, mlb_path)
    
    return model_path, mlb_path

def main():
    """
    Main training pipeline
    """
    try:
        # Load and preprocess data
        data = load_data(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data', 'augmented_disease_symptoms.csv'))
        X, y, mlb, class_weights = preprocess_data(data)
        
        # Train model
        model = train_model(X, y, class_weights)
        
        # Save model and encoders
        save_model(model, mlb, 'model')
        
        logger.info("Training completed successfully!")
        
    except Exception as e:
        logger.error(f"Training failed: {e}", exc_info=True)
        raise

if __name__ == "__main__":
    main()
