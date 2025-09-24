import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { 
  Container, 
  Typography, 
  Box, 
  Button, 
  Grid, 
  Card, 
  CardContent, 
  CardActions,
  CardMedia
} from '@mui/material';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import FactCheckIcon from '@mui/icons-material/FactCheck';

const Home = () => {
  return (
    <Container maxWidth="lg">
      {/* Hero Section */}
      <Box 
        sx={{ 
          py: 8,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        <HealthAndSafetyIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
        <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
          AI Healthcare Bot
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph sx={{ maxWidth: 600, mb: 4 }}>
          Advanced disease prediction system powered by artificial intelligence.
          Get insights about possible health conditions based on your symptoms.
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          size="large" 
          component={RouterLink} 
          to="/symptom-checker"
          sx={{ 
            py: 1.5, 
            px: 4, 
            borderRadius: 2,
            fontSize: '1.1rem'
          }}
        >
          Check Your Symptoms
        </Button>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 6 }}>
        <Typography variant="h4" component="h2" textAlign="center" gutterBottom>
          How It Works
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {/* Feature 1 */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }} className="card-hover">
              <CardMedia
                component="div"
                sx={{
                  pt: '56.25%',
                  bgcolor: 'rgba(25, 118, 210, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MedicalServicesIcon sx={{ fontSize: 80, color: 'primary.main' }} />
                </Box>
              </CardMedia>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h5" component="h2">
                  Input Your Symptoms
                </Typography>
                <Typography>
                  Select from our comprehensive list of symptoms. The more details you provide, the more accurate our predictions will be.
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" color="primary" component={RouterLink} to="/symptom-checker">
                  Get Started
                </Button>
              </CardActions>
            </Card>
          </Grid>
          
          {/* Feature 2 */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }} className="card-hover">
              <CardMedia
                component="div"
                sx={{
                  pt: '56.25%',
                  bgcolor: 'rgba(25, 118, 210, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FactCheckIcon sx={{ fontSize: 80, color: 'primary.main' }} />
                </Box>
              </CardMedia>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h5" component="h2">
                  AI Analysis
                </Typography>
                <Typography>
                  Our advanced machine learning model analyzes your symptoms and compares them with thousands of medical cases to identify possible conditions.
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" color="primary" component={RouterLink} to="/about">
                  Learn More
                </Button>
              </CardActions>
            </Card>
          </Grid>
          
          {/* Feature 3 */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }} className="card-hover">
              <CardMedia
                component="div"
                sx={{
                  pt: '56.25%',
                  bgcolor: 'rgba(25, 118, 210, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <HealthAndSafetyIcon sx={{ fontSize: 80, color: 'primary.main' }} />
                </Box>
              </CardMedia>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h5" component="h2">
                  Get Results & Guidance
                </Typography>
                <Typography>
                  Receive a list of potential conditions with confidence levels, along with precautions, prevention tips, and advice on when to see a doctor.
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" color="primary" component={RouterLink} to="/symptom-checker">
                  Try Now
                </Button>
              </CardActions>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Disclaimer Section */}
      <Box className="disclaimer" sx={{ my: 6 }}>
        <Typography variant="h6" gutterBottom>
          Medical Disclaimer
        </Typography>
        <Typography variant="body2">
          This application is designed for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </Typography>
      </Box>
    </Container>
  );
};

export default Home;
