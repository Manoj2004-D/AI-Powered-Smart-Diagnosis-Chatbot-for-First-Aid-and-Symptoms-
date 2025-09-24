import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Chip,
  Button,
  CircularProgress,
} from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
}));

const SymptomChip = styled(Chip)(({ theme }) => ({
  margin: theme.spacing(0.5),
}));

const SymptomSelector = ({ onSymptomsChange, selectedSymptoms }) => {
  const [symptoms, setSymptoms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSymptoms = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/symptoms');
        const data = await response.json();
        if (data.success) {
          setSymptoms(data.symptoms);
        }
      } catch (error) {
        console.error('Error fetching symptoms:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSymptoms();
  }, []);

  const handleSymptomToggle = (symptom) => {
    const currentIndex = selectedSymptoms.indexOf(symptom);
    const newSelected = [...selectedSymptoms];

    if (currentIndex === -1) {
      newSelected.push(symptom);
    } else {
      newSelected.splice(currentIndex, 1);
    }

    onSymptomsChange(newSelected);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <StyledPaper>
      <Typography variant="h6" gutterBottom>
        Select Symptoms
      </Typography>
      <Box display="flex" flexWrap="wrap" gap={1}>
        {symptoms.map((symptom) => (
          <SymptomChip
            key={symptom}
            label={symptom}
            clickable
            color={selectedSymptoms.includes(symptom) ? 'primary' : 'default'}
            onClick={() => handleSymptomToggle(symptom)}
            variant={selectedSymptoms.includes(symptom) ? 'filled' : 'outlined'}
          />
        ))}
      </Box>
    </StyledPaper>
  );
};

export default SymptomSelector;
