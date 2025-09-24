# AI Healthcare Bot - Machine Learning Model

This directory contains the machine learning model for the AI Healthcare Bot, which predicts possible diseases based on user-inputted symptoms.

## Overview

The model is built using scikit-learn and trained on a dataset of disease-symptom relationships. It uses a Random Forest Classifier to predict the most likely diseases based on the symptoms provided by the user.

## Files

- `train.py`: Script to train the machine learning model
- `predict.py`: Script to make predictions using the trained model
- `data/disease_symptoms.csv`: Dataset containing disease-symptom relationships
- `disease_prediction_model.pkl`: Trained model (generated after running train.py)
- `symptom_mlb.pkl`: MultiLabelBinarizer for symptom encoding (generated after running train.py)

## Training the Model

To train the model, run:

```bash
python train.py
```

This will:
1. Load the disease-symptoms dataset
2. Preprocess the data
3. Train a Random Forest Classifier
4. Evaluate the model's performance
5. Save the trained model and MultiLabelBinarizer to disk

## Making Predictions

The `predict.py` script provides an interface for making predictions. It can be used in two ways:

### 1. Command Line Interface

```bash
python predict.py "fever,cough,fatigue"
```

This will return a JSON object with predictions for the most likely diseases based on the provided symptoms.

### 2. API Mode

The script can also be used to get the list of all available symptoms:

```bash
python predict.py --get-symptoms
```

## Integration with Backend

The Node.js backend communicates with this model using the `python-shell` package, which allows for seamless integration between JavaScript and Python.

## Model Performance

The model is evaluated using standard classification metrics:
- Accuracy
- Precision
- Recall
- F1-score

The performance metrics are logged during training.

## Extending the Model

To improve the model:

1. Enhance the dataset with more diseases and symptoms
2. Experiment with different machine learning algorithms
3. Add symptom severity as a feature
4. Incorporate medical knowledge through feature engineering
5. Implement ensemble methods for better prediction accuracy
