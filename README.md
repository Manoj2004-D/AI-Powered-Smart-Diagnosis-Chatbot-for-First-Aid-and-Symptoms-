# AI Healthcare Bot: Disease Prediction System

A modern, full-stack AI-powered web application designed to predict human diseases based on user-inputted symptoms. The system uses a trained machine learning model to analyze symptoms and provide possible diagnoses with confidence levels, along with precautions, prevention tips, and guidance on when to seek medical attention.

## Features

- **Symptom Analysis**: Users can input multiple symptoms through an intuitive interface
- **AI-Powered Predictions**: Advanced machine learning model trained on medical datasets
- **Detailed Results**: Provides possible diseases with confidence percentages
- **Medical Guidance**: Offers precautions, prevention tips, and advice on when to consult a doctor
- **Responsive Design**: Works seamlessly across desktop and mobile devices
- **Secure Backend**: RESTful API with proper data validation and security measures

## Project Structure

```
human-disease-prediction/
│
├── frontend/                 # React frontend application
│   ├── public/               # Static assets
│   ├── src/                  # Source code
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components
│   │   └── styles/           # CSS/SCSS styles
│   └── package.json          # Frontend dependencies
│
├── backend/                  # Node.js backend API
│   ├── routes/               # API route definitions
│   ├── controllers/          # Request handlers
│   ├── services/             # Business logic
│   └── app.js                # Main application file
│
├── model/                    # ML model components
│   ├── data/                 # Training and testing datasets
│   ├── notebooks/            # Jupyter notebooks for model development
│   ├── train.py              # Model training script
│   └── model.pkl             # Saved trained model
│
├── database/                 # Database configuration
│   ├── schema.sql            # Database schema
│   └── seed.js               # Seed data for development
│
├── .env                      # Environment variables
├── docker-compose.yml        # Docker configuration
└── requirements.txt          # Python dependencies for ML model
```

## Technologies Used

- **Frontend**: React.js, Material-UI, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **ML Model**: Python, scikit-learn, pandas, numpy
- **Deployment**: Docker, Docker Compose

## Getting Started

### Prerequisites

- Node.js (v14+)
- Python (v3.8+)
- MongoDB
- Docker and Docker Compose (optional)

### Installation

1. Clone the repository
2. Set up environment variables in `.env`
3. Install dependencies:
   ```
   # Frontend
   cd frontend
   npm install
   
   # Backend
   cd ../backend
   npm install
   
   # ML Model
   cd ../model
   pip install -r requirements.txt
   ```
4. Start the application:
   ```
   # Using Docker
   docker-compose up
   
   # Or start services individually
   cd frontend && npm start
   cd backend && npm start
   ```

## Usage

1. Navigate to the application in your browser
2. Enter your symptoms in the provided interface
3. Review the AI predictions and medical guidance
4. Consult a healthcare professional for definitive diagnosis

## Disclaimer

This application is designed for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.

## License

MIT License
