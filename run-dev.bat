@echo off
echo Starting AI Healthcare Bot Development Environment

echo Training ML model...
cd model
python train.py
cd ..

echo Starting backend server...
start cmd /k "cd backend && python app.py"

echo Starting frontend application...
start cmd /k "cd frontend && npm install && npm start"

echo Development environment started!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Open your browser and navigate to http://localhost:3000
