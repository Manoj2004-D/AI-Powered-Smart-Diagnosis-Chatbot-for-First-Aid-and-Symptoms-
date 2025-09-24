/**
 * Seed script to populate the database with initial data
 */
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

// MongoDB connection string from environment variables
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ai-healthcare-bot';

// Models (these would typically be in separate files)
const Symptom = mongoose.model('Symptom', new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String
}));

const Disease = mongoose.model('Disease', new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String,
  symptoms: [{ type: String }],
  precautions: [{ type: String }],
  when_to_see_doctor: String
}));

// Function to read and parse the disease_symptoms.csv file
const parseDiseaseSymptoms = () => {
  try {
    const filePath = path.join(__dirname, '../model/data/disease_symptoms.csv');
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const lines = fileContent.split('\n');
    
    // Skip header row
    const dataRows = lines.slice(1);
    
    const diseases = [];
    const allSymptoms = new Set();
    
    dataRows.forEach(row => {
      if (!row.trim()) return; // Skip empty rows
      
      const columns = row.split(',');
      const diseaseName = columns[0];
      const diseaseSymptoms = columns.slice(1).filter(s => s && s.trim());
      
      // Add to diseases array
      diseases.push({
        name: diseaseName,
        symptoms: diseaseSymptoms,
        // Default precautions and when_to_see_doctor
        precautions: [
          'Rest and stay hydrated',
          'Monitor your symptoms',
          'Consult with a healthcare professional',
          'Follow prescribed treatment'
        ],
        when_to_see_doctor: 'If symptoms persist or worsen, or if you experience severe symptoms'
      });
      
      // Add to all symptoms set
      diseaseSymptoms.forEach(symptom => {
        if (symptom && symptom.trim()) {
          allSymptoms.add(symptom.trim());
        }
      });
    });
    
    return { diseases, symptoms: Array.from(allSymptoms) };
  } catch (error) {
    console.error('Error parsing disease_symptoms.csv:', error);
    return { diseases: [], symptoms: [] };
  }
};

// Function to seed the database
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await Symptom.deleteMany({});
    await Disease.deleteMany({});
    console.log('Cleared existing data');
    
    // Parse disease_symptoms.csv
    const { diseases, symptoms } = parseDiseaseSymptoms();
    
    // Add specific disease information
    const diseaseInfo = {
      'Common Cold': {
        description: 'A viral infection of the upper respiratory tract that primarily affects the nose and throat.',
        precautions: [
          'Rest and stay hydrated',
          'Use over-the-counter cold medications',
          'Use a humidifier or take a hot shower to ease congestion',
          'Wash hands frequently to prevent spreading'
        ],
        when_to_see_doctor: 'If symptoms persist for more than 10 days, or if you have a high fever, severe sore throat, or earache'
      },
      'Influenza': {
        description: 'A contagious respiratory illness caused by influenza viruses that infect the nose, throat, and sometimes the lungs.',
        precautions: [
          'Rest and stay hydrated',
          'Take fever reducers like acetaminophen or ibuprofen',
          'Avoid contact with others to prevent spreading',
          'Consider antiviral medications if prescribed by a doctor'
        ],
        when_to_see_doctor: 'If you have difficulty breathing, chest pain, persistent high fever, or if you are in a high-risk group (elderly, pregnant, or immunocompromised)'
      },
      'Pneumonia': {
        description: 'An infection that inflames the air sacs in one or both lungs, which may fill with fluid.',
        precautions: [
          'Get plenty of rest',
          'Stay hydrated',
          'Take medication as prescribed by your doctor',
          'Use a humidifier to ease breathing'
        ],
        when_to_see_doctor: 'Immediately if you have difficulty breathing, chest pain, persistent high fever, or if symptoms worsen after initial improvement'
      }
    };
    
    // Update disease information where available
    diseases.forEach(disease => {
      const info = diseaseInfo[disease.name];
      if (info) {
        disease.description = info.description;
        disease.precautions = info.precautions;
        disease.when_to_see_doctor = info.when_to_see_doctor;
      }
    });
    
    // Seed symptoms
    const symptomDocs = symptoms.map(name => ({ name }));
    await Symptom.insertMany(symptomDocs);
    console.log(`Seeded ${symptomDocs.length} symptoms`);
    
    // Seed diseases
    await Disease.insertMany(diseases);
    console.log(`Seeded ${diseases.length} diseases`);
    
    console.log('Database seeding completed successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    // Close MongoDB connection
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
  }
};

// Run the seed function
seedDatabase();
