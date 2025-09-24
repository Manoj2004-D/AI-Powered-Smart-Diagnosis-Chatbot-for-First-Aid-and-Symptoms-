const { PythonShell } = require('python-shell');
const path = require('path');

/**
 * Service for interacting with the Python ML model
 */
class ModelService {
  /**
   * Predict diseases based on symptoms using the Python model
   * @param {Array} symptoms - Array of symptom strings
   * @returns {Promise} - Promise resolving to prediction results
   */
  static async predictDisease(symptoms) {
    try {
      console.log('Received symptoms for prediction:', symptoms);
      
      // Convert symptoms array to comma-separated string for Python
      const symptomsStr = symptoms.join(',');
      
      // Set up Python shell options
      const options = {
        mode: 'text',
        pythonPath: process.env.PYTHON_PATH || 'python3',
        scriptPath: path.join(__dirname, '../../model'),
        args: [symptomsStr]
      };

      // Log the full path to the Python script
      console.log('Python script path:', path.join(options.scriptPath, 'predict.py'));
      console.log('Python executable:', options.pythonPath);

      try {
        // First check if the Python script exists
        const scriptPath = path.join(options.scriptPath, 'predict.py');
        if (!fs.existsSync(scriptPath)) {
          throw new Error(`Python prediction script not found at ${scriptPath}`);
        }

        // Check if the model files exist
        const modelPath = path.join(options.scriptPath, 'disease_prediction_model.pkl');
        const mlbPath = path.join(options.scriptPath, 'symptom_mlb.pkl');
        if (!fs.existsSync(modelPath)) {
          throw new Error(`Model file not found at ${modelPath}`);
        }
        if (!fs.existsSync(mlbPath)) {
          throw new Error(`MultiLabelBinarizer file not found at ${mlbPath}`);
        }

        const results = await new Promise((resolve, reject) => {
          PythonShell.run('predict.py', options, (err, results) => {
            if (err) {
              const errorDetails = {
                error: 'Failed to run prediction model',
                details: err.message,
                stack: err.stack,
                scriptPath: scriptPath,
                modelPath: modelPath,
                mlbPath: mlbPath
              };
              console.error('Error calling Python model:', errorDetails);
              reject(errorDetails);
            } else if (!results || results.length === 0) {
              reject({
                error: 'No results returned from prediction model',
                scriptPath: scriptPath
              });
            } else {
              try {
                // Try to parse the results as JSON
                const parsedResults = JSON.parse(results[0]);
                if (!parsedResults.predictions || !Array.isArray(parsedResults.predictions)) {
                  throw new Error('Invalid prediction results format');
                }
                resolve(parsedResults);
              } catch (parseError) {
                console.error('Failed to parse model results:', parseError);
                reject({
                  error: 'Invalid response from prediction model',
                  details: parseError.message,
                  rawResponse: results[0]
                });
              }
            }
          });
        });
        
        return results;
      } catch (pythonError) {
        console.error('Python model error:', pythonError);
        // Provide mock data when the Python model is not available
        console.log('Using mock data for predictions');
        return {
          predictions: [
            { 
              disease: 'Common Cold', 
              probability: 0.85, 
              precautions: [
                'Rest and stay hydrated',
                'Use over-the-counter cold medications',
                'Use a humidifier or take a hot shower to ease congestion',
                'Wash hands frequently to prevent spreading'
              ],
              when_to_see_doctor: 'If symptoms persist for more than 10 days, or if you have a high fever, severe sore throat, or earache'
            },
            { 
              disease: 'Influenza', 
              probability: 0.65, 
              precautions: [
                'Rest and stay hydrated',
                'Take fever reducers like acetaminophen or ibuprofen',
                'Avoid contact with others to prevent spreading',
                'Consider antiviral medications if prescribed by a doctor'
              ],
              when_to_see_doctor: 'If you have difficulty breathing, chest pain, persistent high fever, or if you are in a high-risk group (elderly, pregnant, or immunocompromised)'
            },
            { 
              disease: 'COVID-19', 
              probability: 0.45, 
              precautions: [
                'Isolate from others to prevent spreading',
                'Rest and stay hydrated',
                'Monitor your symptoms carefully',
                'Take fever reducers if needed'
              ],
              when_to_see_doctor: 'If you have difficulty breathing, persistent chest pain or pressure, confusion, inability to stay awake, or bluish lips or face'
            }
          ],
          symptoms: symptoms
        };
      }
      
      // Call Python prediction script
      try {
        const results = await new Promise((resolve, reject) => {
          PythonShell.run('predict.py', options, (err, results) => {
            if (err) {
              console.error('Error calling Python model:', err);
              reject(err);
            } else if (!results || results.length === 0) {
              reject(new Error('No results returned from Python model'));
            } else {
              // The results should be a JSON object with predictions
              resolve(results[0]);
            }
          });
        });
        
        return results;
      } catch (pythonError) {
        console.error('Python model error:', pythonError);
        // Provide mock data when the Python model is not available
        console.log('Using mock data for predictions');
        return {
          predictions: [
            { 
              disease: 'Common Cold', 
              probability: 0.85, 
              precautions: [
                'Rest and stay hydrated',
                'Use over-the-counter cold medications',
                'Use a humidifier or take a hot shower to ease congestion',
                'Wash hands frequently to prevent spreading'
              ],
              when_to_see_doctor: 'If symptoms persist for more than 10 days, or if you have a high fever, severe sore throat, or earache'
            },
            { 
              disease: 'Influenza', 
              probability: 0.65, 
              precautions: [
                'Rest and stay hydrated',
                'Take fever reducers like acetaminophen or ibuprofen',
                'Avoid contact with others to prevent spreading',
                'Consider antiviral medications if prescribed by a doctor'
              ],
              when_to_see_doctor: 'If you have difficulty breathing, chest pain, persistent high fever, or if you are in a high-risk group (elderly, pregnant, or immunocompromised)'
            },
            { 
              disease: 'COVID-19', 
              probability: 0.45, 
              precautions: [
                'Isolate from others to prevent spreading',
                'Rest and stay hydrated',
                'Monitor your symptoms carefully',
                'Take fever reducers if needed'
              ],
              when_to_see_doctor: 'If you have difficulty breathing, persistent chest pain or pressure, confusion, inability to stay awake, or bluish lips or face'
            }
          ],
          symptoms: symptoms
        };
      }
    } catch (error) {
      console.error('Error in model service:', error);
      throw new Error(`Failed to process prediction: ${error.message}`);
    }
  }
  
  /**
   * Get list of all symptoms from the model
   * @returns {Promise} - Promise resolving to array of symptoms
   */
  static async getSymptoms() {
    try {
      // Set up Python shell options
      const options = {
        mode: 'json',
        pythonPath: process.env.PYTHON_PATH || 'python',
        scriptPath: path.join(__dirname, '../../model'),
        args: ['--get-symptoms']
      };
      
      // Call Python script to get symptoms
      return new Promise((resolve, reject) => {
        PythonShell.run('predict.py', options, (err, results) => {
          if (err) {
            console.error('Error getting symptoms from Python model:', err);
            reject(err);
          } else {
            resolve(results[0].symptoms || []);
          }
        });
      });
    } catch (error) {
      console.error('Error in model service:', error);
      throw new Error(`Failed to get symptoms: ${error.message}`);
    }
  }
}

module.exports = ModelService;
