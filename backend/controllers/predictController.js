const ModelService = require('../services/modelService');

/**
 * Controller for disease prediction operations
 */

/**
 * Predict diseases based on symptoms
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.predictDisease = async (req, res) => {
  try {
    const { symptoms } = req.body;
    
    if (!symptoms || symptoms.length === 0) {
      return res.status(400).json({ 
        status: 'error', 
        message: 'Please select at least one symptom' 
      });
    }

    // Get symptom names from the symptomsController
    const symptomsController = require('./symptomsController');
    const allSymptoms = symptomsController.getAllSymptoms({}, { 
      status: () => ({ json: (data) => data })
    });

    // Validate that all symptom IDs are valid
    const invalidSymptoms = symptoms.filter(id => !allSymptoms.some(s => s.id === id));
    if (invalidSymptoms.length > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid symptom(s) selected',
        invalidSymptoms: invalidSymptoms
      });
    }
    
    // Map symptom IDs to names
    const symptomNames = symptoms.map(id => {
      const symptom = allSymptoms.find(s => s.id === id);
      return symptom ? symptom.name.toLowerCase() : `Unknown Symptom (${id})`;
    });

    // Call the model service to get predictions
    const predictionResult = await ModelService.predictDisease(symptomNames);
    
    // Check if there was an error in the prediction
    if (predictionResult.error) {
      console.error('Prediction model error:', predictionResult.error);
      return res.status(500).json({
        status: 'error',
        message: 'Failed to process prediction',
        error: predictionResult.error
      });
    }

    // Return the prediction results
    res.status(200).json({
      predictions: predictionResult.predictions,
      symptoms: symptomNames
    });
    
  } catch (error) {
    console.error('Error predicting disease:', error);
    res.status(500).json({ 
      status: 'error', 
      message: 'An unexpected error occurred while processing your request',
      error: error.message
    });
  }
}
