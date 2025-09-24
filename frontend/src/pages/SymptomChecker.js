import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
  Alert,
  FormControl,
  FormHelperText
} from '@mui/material';
import Select from 'react-select';
import axios from 'axios';

const SymptomChecker = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [symptoms, setSymptoms] = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationError, setValidationError] = useState('');

  const steps = ['Select Symptoms', 'Review & Submit'];

  // Fetch symptoms from local JSON file
  useEffect(() => {
    const fetchSymptoms = async () => {
      try {
        setLoading(true);
        console.log('Fetching symptoms from local JSON file...');
        
        // Use the local test_symptoms.json file
        const response = await axios.get('/test_symptoms.json');
        console.log('JSON Response:', response.data);
        
        if (response.data && response.data.symptoms) {
          const symptomsList = response.data.symptoms;
          console.log('Symptoms received:', symptomsList);
          
          // Format symptoms for react-select
          const formattedSymptoms = symptomsList.map(symptom => ({
            value: symptom,
            label: symptom.charAt(0).toUpperCase() + symptom.slice(1)
          }));
          
          console.log('Formatted symptoms:', formattedSymptoms);
          setSymptoms(formattedSymptoms);
        } else {
          console.error('Invalid JSON response:', response.data);
          throw new Error('Failed to fetch symptoms');
        }
        setLoading(false);
      } catch (err) {
        console.error('Error fetching symptoms:', err);
        setError('Failed to load symptoms. Please try again later.');
        setLoading(false);
        
        // Show a user-friendly error message
        setSymptoms([]);
      }
    };

    fetchSymptoms();
  }, []);

  const handleNext = () => {
    if (activeStep === 0 && selectedSymptoms.length === 0) {
      setValidationError('Please select at least one symptom');
      return;
    }
    
    setValidationError('');
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
    setValidationError('');
  };

  const handleSymptomChange = (selected) => {
    setSelectedSymptoms(selected || []);
    if (selected && selected.length > 0) {
      setValidationError('');
    }
  };

  const handleSubmit = async () => {
    if (selectedSymptoms.length === 0) {
      setValidationError('Please select at least one symptom');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // Extract just the symptom values (not the label/value objects)
      const symptomValues = selectedSymptoms.map(s => s.value);
      console.log('Selected symptoms:', symptomValues);
      
      // Generate mock predictions based on selected symptoms
      const mockDiseases = {
        'fever': ['Influenza', 'Common Cold', 'COVID-19'],
        'cough': ['Bronchitis', 'Pneumonia', 'Asthma'],
        'headache': ['Migraine', 'Sinusitis', 'Tension Headache'],
        'sore throat': ['Strep Throat', 'Tonsillitis', 'Laryngitis'],
        'fatigue': ['Chronic Fatigue Syndrome', 'Anemia', 'Depression'],
        'nausea': ['Gastroenteritis', 'Food Poisoning', 'Migraine'],
        'dizziness': ['Vertigo', 'Low Blood Pressure', 'Anemia'],
        'chest pain': ['Angina', 'Heart Attack', 'Acid Reflux'],
        'shortness of breath': ['Asthma', 'COPD', 'Heart Failure'],
        'abdominal pain': ['Appendicitis', 'Irritable Bowel Syndrome', 'Gastritis']
      };
      
      // Find potential diseases based on symptoms
      let potentialDiseases = new Set();
      symptomValues.forEach(symptom => {
        if (mockDiseases[symptom]) {
          mockDiseases[symptom].forEach(disease => potentialDiseases.add(disease));
        }
      });
      
      // If no specific diseases found, use default ones
      if (potentialDiseases.size === 0) {
        potentialDiseases = new Set(['Common Cold', 'Influenza', 'Allergies']);
      }
      
      // Convert to array and take top 3
      const topDiseases = Array.from(potentialDiseases).slice(0, 3);
      
      // Generate probabilities (higher if multiple symptoms match)
      const predictions = topDiseases.map((disease, index) => {
        // Base probability decreases with index
        const baseProbability = 0.9 - (index * 0.2);
        
        return {
          disease: disease,
          probability: baseProbability,
          precautions: [
            'Rest and stay hydrated',
            'Monitor your symptoms',
            'Avoid activities that worsen symptoms',
            'Consider over-the-counter medications for symptom relief'
          ],
          when_to_see_doctor: 'If symptoms persist or worsen, or if you are concerned about your condition'
        };
      });
      
      // Create results object
      const mockResults = {
        success: true,
        predictions: predictions,
        symptoms: symptomValues,
        unknown_symptoms: []
      };
      
      console.log('Generated predictions:', mockResults);
      
      // Navigate to results page with the prediction data
      navigate('/results', { state: { results: mockResults } });
    } catch (err) {
      console.error('Error submitting symptoms:', err);
      setError('Failed to process your symptoms. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const symptomOptions = symptoms.map(symptom => ({
    value: symptom.id,
    label: symptom.name
  }));

  const customSelectStyles = {
    control: (provided) => ({
      ...provided,
      minHeight: '56px',
      borderColor: validationError ? '#d32f2f' : provided.borderColor,
      '&:hover': {
        borderColor: validationError ? '#d32f2f' : provided.borderColor
      }
    }),
    multiValue: (provided) => ({
      ...provided,
      backgroundColor: '#e3f2fd',
    }),
    multiValueLabel: (provided) => ({
      ...provided,
      color: '#1976d2',
    }),
    multiValueRemove: (provided) => ({
      ...provided,
      color: '#1976d2',
      '&:hover': {
        backgroundColor: '#bbdefb',
        color: '#0d47a1',
      },
    }),
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Select your symptoms
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Choose all symptoms you are currently experiencing. The more accurate information you provide, the better our prediction will be.
            </Typography>
            
            <FormControl fullWidth error={!!validationError} sx={{ mt: 2 }}>
              <Select
                isMulti
                name="symptoms"
                options={symptomOptions}
                className="basic-multi-select"
                classNamePrefix="select"
                placeholder="Type or select symptoms..."
                value={selectedSymptoms}
                onChange={handleSymptomChange}
                styles={customSelectStyles}
                isLoading={loading && symptoms.length === 0}
              />
              {validationError && (
                <FormHelperText error>{validationError}</FormHelperText>
              )}
            </FormControl>
          </Box>
        );
      case 1:
        return (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Review your symptoms
            </Typography>
            <Paper elevation={1} sx={{ p: 3, mt: 2, bgcolor: '#f5f5f5' }}>
              <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                Selected Symptoms:
              </Typography>
              {selectedSymptoms.length > 0 ? (
                <Box component="ul" sx={{ pl: 2 }}>
                  {selectedSymptoms.map((symptom) => (
                    <Typography component="li" key={symptom.value}>
                      {symptom.label}
                    </Typography>
                  ))}
                </Box>
              ) : (
                <Typography color="text.secondary">No symptoms selected</Typography>
              )}
            </Paper>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Please verify that all your symptoms are correctly listed above. You can go back to make changes if needed.
            </Typography>
          </Box>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" className="page-title" gutterBottom>
          Symptom Checker
        </Typography>
        
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}
        
        <Paper elevation={3} sx={{ p: 4 }}>
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          
          {getStepContent(activeStep)}
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              disabled={activeStep === 0 || loading}
              onClick={handleBack}
              variant="outlined"
            >
              Back
            </Button>
            
            <Box>
              {activeStep === steps.length - 1 ? (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSubmit}
                  disabled={loading || selectedSymptoms.length === 0}
                  startIcon={loading && <CircularProgress size={20} color="inherit" />}
                >
                  {loading ? 'Processing...' : 'Get Results'}
                </Button>
              ) : (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleNext}
                  disabled={loading}
                >
                  Next
                </Button>
              )}
            </Box>
          </Box>
        </Paper>
        
        <Box className="disclaimer" sx={{ mt: 4 }}>
          <Typography variant="body2">
            <strong>Disclaimer:</strong> This tool provides general information and is not a substitute for professional medical advice. Always consult with a healthcare provider for medical concerns.
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default SymptomChecker;
