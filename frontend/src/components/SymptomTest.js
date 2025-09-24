import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Box, Typography, CircularProgress, Paper, Chip } from '@mui/material';

const SymptomTest = () => {
  const [symptoms, setSymptoms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSymptoms = async () => {
      try {
        setLoading(true);
        console.log('Fetching symptoms from API...');
        const response = await axios.get('http://localhost:5000/api/symptoms');
        console.log('API Response:', response.data);
        
        if (response.data.success) {
          setSymptoms(response.data.symptoms);
        } else {
          throw new Error('Failed to fetch symptoms');
        }
      } catch (err) {
        console.error('Error fetching symptoms:', err);
        setError('Failed to load symptoms. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchSymptoms();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Paper sx={{ p: 3, m: 2 }}>
      <Typography variant="h6" gutterBottom>
        Available Symptoms ({symptoms.length})
      </Typography>
      <Box display="flex" flexWrap="wrap" gap={1}>
        {symptoms.map((symptom, index) => (
          <Chip key={index} label={symptom} />
        ))}
      </Box>
    </Paper>
  );
};

export default SymptomTest;
