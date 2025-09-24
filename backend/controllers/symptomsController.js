/**
 * Controller for symptom-related operations
 */

// This would typically come from a database, but for simplicity we're hardcoding it
const symptoms = [
  { id: 1, name: 'Fever' },
  { id: 2, name: 'Cough' },
  { id: 3, name: 'Fatigue' },
  { id: 4, name: 'Shortness of breath' },
  { id: 5, name: 'Headache' },
  { id: 6, name: 'Sore throat' },
  { id: 7, name: 'Muscle pain' },
  { id: 8, name: 'Chills' },
  { id: 9, name: 'Loss of taste or smell' },
  { id: 10, name: 'Nausea' },
  { id: 11, name: 'Diarrhea' },
  { id: 12, name: 'Congestion' },
  { id: 13, name: 'Chest pain' },
  { id: 14, name: 'Abdominal pain' },
  { id: 15, name: 'Dizziness' },
  { id: 16, name: 'Rash' },
  { id: 17, name: 'Joint pain' },
  { id: 18, name: 'Vomiting' },
  { id: 19, name: 'Loss of appetite' },
  { id: 20, name: 'Swollen lymph nodes' },
  { id: 21, name: 'Back pain' },
  { id: 22, name: 'Blurred vision' },
  { id: 23, name: 'Constipation' },
  { id: 24, name: 'Dry cough' },
  { id: 25, name: 'Ear pain' },
  { id: 26, name: 'Eye redness' },
  { id: 27, name: 'Fast heart rate' },
  { id: 28, name: 'Frequent urination' },
  { id: 29, name: 'High blood pressure' },
  { id: 30, name: 'Insomnia' },
  { id: 31, name: 'Itching' },
  { id: 32, name: 'Night sweats' },
  { id: 33, name: 'Numbness' },
  { id: 34, name: 'Pale skin' },
  { id: 35, name: 'Runny nose' },
  { id: 36, name: 'Skin discoloration' },
  { id: 37, name: 'Sneezing' },
  { id: 38, name: 'Stiff neck' },
  { id: 39, name: 'Swelling' },
  { id: 40, name: 'Tingling' },
  { id: 41, name: 'Weight loss' },
  { id: 42, name: 'Wheezing' }
];

/**
 * Get all available symptoms
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getAllSymptoms = (req, res) => {
  try {
    res.status(200).json(symptoms);
  } catch (error) {
    console.error('Error fetching symptoms:', error);
    res.status(500).json({ 
      status: 'error', 
      message: 'Failed to fetch symptoms',
      error: error.message
    });
  }
};
