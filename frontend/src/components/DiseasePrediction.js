import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Chip,
  CircularProgress,
} from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
}));

const DiseasePrediction = ({ selectedSymptoms }) => {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedSymptoms.length === 0) {
      setPredictions([]);
      return;
    }

    const fetchPredictions = async () => {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:5000/api/predict', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ symptoms: selectedSymptoms }),
        });
        const data = await response.json();
        
        if (data.success) {
          setPredictions(data.predictions);
        }
      } catch (error) {
        console.error('Error fetching predictions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPredictions();
  }, [selectedSymptoms]);

  return (
    <StyledPaper>
      <Typography variant="h6" gutterBottom>
        Disease Predictions
      </Typography>
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
          <CircularProgress />
        </Box>
      ) : predictions.length === 0 ? (
        <Typography color="textSecondary">
          Select symptoms to get predictions
        </Typography>
      ) : (
        <List>
          {predictions.map((prediction, index) => (
            <ListItem key={index}>
              <ListItemText
                primary={prediction.disease}
                secondary={`Probability: ${(prediction.probability * 100).toFixed(1)}%`}
              />
              <ListItemSecondaryAction>
                <Chip
                  label="View Details"
                  onClick={() => {
                    // TODO: Implement disease details modal
                    console.log('Show details for:', prediction.disease);
                  }}
                  size="small"
                />
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      )}
    </StyledPaper>
  );
};

export default DiseasePrediction;
