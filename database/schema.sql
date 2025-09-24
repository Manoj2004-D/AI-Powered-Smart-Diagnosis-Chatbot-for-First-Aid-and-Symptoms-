-- AI Healthcare Bot Database Schema

-- Users table to store user information
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    date_of_birth DATE,
    gender VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Symptoms table to store all available symptoms
CREATE TABLE symptoms (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Diseases table to store disease information
CREATE TABLE diseases (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Disease_Symptoms junction table for many-to-many relationship
CREATE TABLE disease_symptoms (
    id SERIAL PRIMARY KEY,
    disease_id INTEGER REFERENCES diseases(id) ON DELETE CASCADE,
    symptom_id INTEGER REFERENCES symptoms(id) ON DELETE CASCADE,
    weight FLOAT DEFAULT 1.0, -- Importance of this symptom for this disease
    UNIQUE(disease_id, symptom_id)
);

-- Precautions table to store precaution information for diseases
CREATE TABLE precautions (
    id SERIAL PRIMARY KEY,
    disease_id INTEGER REFERENCES diseases(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Medical_Advice table to store when to see doctor information
CREATE TABLE medical_advice (
    id SERIAL PRIMARY KEY,
    disease_id INTEGER REFERENCES diseases(id) ON DELETE CASCADE,
    when_to_see_doctor TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User_Consultations table to store user consultation history
CREATE TABLE user_consultations (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    consultation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    symptoms JSON NOT NULL -- Array of symptom IDs
);

-- Consultation_Results table to store prediction results
CREATE TABLE consultation_results (
    id SERIAL PRIMARY KEY,
    consultation_id INTEGER REFERENCES user_consultations(id) ON DELETE CASCADE,
    disease_id INTEGER REFERENCES diseases(id) ON DELETE CASCADE,
    probability FLOAT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Feedback table to store user feedback on predictions
CREATE TABLE feedback (
    id SERIAL PRIMARY KEY,
    consultation_id INTEGER REFERENCES user_consultations(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX idx_disease_symptoms_disease_id ON disease_symptoms(disease_id);
CREATE INDEX idx_disease_symptoms_symptom_id ON disease_symptoms(symptom_id);
CREATE INDEX idx_user_consultations_user_id ON user_consultations(user_id);
CREATE INDEX idx_consultation_results_consultation_id ON consultation_results(consultation_id);
CREATE INDEX idx_consultation_results_disease_id ON consultation_results(disease_id);
CREATE INDEX idx_feedback_consultation_id ON feedback(consultation_id);
CREATE INDEX idx_feedback_user_id ON feedback(user_id);
