import joblib
import json
import os

# Load the MultiLabelBinarizer
mlb_path = os.path.join('model', 'symptom_mlb.pkl')
print(f"Loading MultiLabelBinarizer from {mlb_path}")
mlb = joblib.load(mlb_path)

# Print information about the MLB
print(f"Number of classes: {len(mlb.classes_)}")
print(f"First 10 symptoms: {list(mlb.classes_)[:10]}")

# Create a simple symptom list for testing
with open('test_symptoms.json', 'w') as f:
    json.dump({
        'symptoms': list(mlb.classes_)
    }, f, indent=2)

print(f"Saved {len(mlb.classes_)} symptoms to test_symptoms.json")
