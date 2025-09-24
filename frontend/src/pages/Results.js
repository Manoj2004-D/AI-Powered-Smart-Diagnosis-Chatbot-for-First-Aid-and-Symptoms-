import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  LinearProgress,
  Divider,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(ArcElement, Tooltip, Legend);

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const results = location.state?.results;

  // Use useEffect hook at the component level, not conditionally
  React.useEffect(() => {
    // If no results are available, redirect to symptom checker
    if (!results) {
      navigate('/symptom-checker');
    }
  }, [navigate, results]);
  
  // If no results are available, don't render anything while redirecting
  if (!results) {
    return null;
  }

  // Check if the results are in the expected format
  if (!results.success && !results.predictions) {
    return (
      <Container maxWidth="md">
        <Box mt={4} mb={4}>
          <Alert severity="error">
            Error: Unable to process prediction results. Please try again.
          </Alert>
          <Box mt={2}>
            <Button 
              startIcon={<ArrowBackIcon />} 
              variant="contained" 
              onClick={() => navigate('/symptom-checker')}
            >
              Back to Symptom Checker
            </Button>
          </Box>
        </Box>
      </Container>
    );
  }

  const { predictions, symptoms, unknown_symptoms } = results;

  // Prepare data for pie chart
  const chartData = {
    labels: predictions.map(pred => pred.disease),
    datasets: [
      {
        data: predictions.map(pred => pred.probability * 100),
        backgroundColor: [
          'rgba(54, 162, 235, 0.7)',
          'rgba(255, 99, 132, 0.7)',
          'rgba(255, 206, 86, 0.7)',
          'rgba(75, 192, 192, 0.7)',
          'rgba(153, 102, 255, 0.7)',
        ],
        borderColor: [
          'rgba(54, 162, 235, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.raw.toFixed(1)}%`;
          }
        }
      }
    },
  };

  const getProgressColor = (probability) => {
    if (probability >= 0.7) return 'error';
    if (probability >= 0.4) return 'warning';
    return 'info';
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/symptom-checker')}
          sx={{ mb: 3 }}
        >
          Back to Symptom Checker
        </Button>

        <Typography variant="h4" component="h1" className="page-title" gutterBottom>
          Analysis Results
        </Typography>

        <Alert severity="info" sx={{ mb: 4 }}>
          Based on the symptoms you provided, our AI model has generated the following predictions. Please remember that this is not a medical diagnosis.
        </Alert>

        <Grid container spacing={4}>
          {/* Left column - Symptoms and Chart */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
              <Box mt={4}>
                <Typography variant="h6" gutterBottom>
                  Based on your symptoms:
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={1} mb={3}>
                  {symptoms.map((symptom, index) => (
                    <Chip key={index} label={symptom} color="primary" variant="outlined" />
                  ))}
                </Box>
                
                {/* Unknown symptoms section */}
                {unknown_symptoms && unknown_symptoms.length > 0 && (
                  <Box mt={2}>
                    <Alert severity="warning">
                      <Typography variant="subtitle1" gutterBottom>
                        The following symptoms were not recognized by our system:
                      </Typography>
                      <Box display="flex" flexWrap="wrap" gap={1}>
                        {unknown_symptoms.map((symptom, index) => (
                          <Chip key={index} label={symptom} color="warning" variant="outlined" />
                        ))}
                      </Box>
                    </Alert>
                  </Box>
                )}
              </Box>
            </Paper>

            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Probability Distribution
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ height: 250, display: 'flex', justifyContent: 'center' }}>
                <Pie data={chartData} options={chartOptions} />
              </Box>
            </Paper>
          </Grid>

          {/* Right column - Predictions */}
          <Grid item xs={12} md={8}>
            <Typography variant="h5" gutterBottom>
              Possible Conditions
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              The following conditions are listed in order of probability based on your symptoms. Please consult with a healthcare professional for proper diagnosis.
            </Typography>

            {predictions.map((prediction, index) => (
              <Card key={index} className="disease-card" sx={{ mb: 3 }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6" component="div">
                      {prediction.disease}
                    </Typography>
                    <Chip 
                      label={`${(prediction.probability * 100).toFixed(1)}%`} 
                      color={getProgressColor(prediction.probability)}
                      sx={{ fontWeight: 'bold' }}
                    />
                  </Box>
                  
                  <Box className="progress-container">
                    <LinearProgress 
                      variant="determinate" 
                      value={prediction.probability * 100} 
                      color={getProgressColor(prediction.probability)}
                      sx={{ height: 10, borderRadius: 5 }}
                    />
                  </Box>

                  <Box sx={{ mt: 3 }}>
                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                      Precautions:
                    </Typography>
                    <List dense>
                      {prediction.precautions.map((precaution, i) => (
                        <ListItem key={i} sx={{ py: 0 }}>
                          <ListItemIcon sx={{ minWidth: 36 }}>
                            <CheckCircleOutlineIcon color="primary" fontSize="small" />
                          </ListItemIcon>
                          <ListItemText primary={precaution} />
                        </ListItem>
                      ))}
                    </List>
                  </Box>

                  <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                      When to see a doctor:
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                      <WarningAmberIcon color="warning" sx={{ mr: 1, mt: 0.5 }} />
                      <Typography variant="body2">
                        {prediction.when_to_see_doctor}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button 
                    size="small" 
                    startIcon={<LocalHospitalIcon />}
                    onClick={() => window.open(`https://www.mayoclinic.org/search/search-results?q=${encodeURIComponent(prediction.disease)}`, '_blank', 'noopener,noreferrer')}
                  >
                    Learn More
                  </Button>
                </CardActions>
              </Card>
            ))}

            <Box className="advice-section">
              <Typography variant="h6" gutterBottom>
                General Advice
              </Typography>
              <Typography variant="body2" paragraph>
                Even if our AI suggests a low probability for serious conditions, it's important to:
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText primary="Monitor your symptoms and seek medical attention if they worsen" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText primary="Stay hydrated and get plenty of rest" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText primary="Consult with a healthcare professional for a proper diagnosis" />
                </ListItem>
              </List>
            </Box>
          </Grid>
        </Grid>

        <Box className="disclaimer" sx={{ mt: 6 }}>
          <Typography variant="subtitle2" gutterBottom fontWeight="bold">
            Medical Disclaimer
          </Typography>
          <Typography variant="body2">
            This application provides information based on the symptoms you've entered, but it is not a substitute for professional medical advice, diagnosis, or treatment. The results shown are based on statistical models and may not reflect your actual condition. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default Results;
