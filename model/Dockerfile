FROM python:3.9-slim

WORKDIR /app

# Copy requirements.txt
COPY ../requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the application
COPY . .

# Train the model when container starts
CMD ["python", "train.py"]
