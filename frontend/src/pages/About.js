import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import PsychologyIcon from '@mui/icons-material/Psychology';
import SecurityIcon from '@mui/icons-material/Security';
import DataObjectIcon from '@mui/icons-material/DataObject';

const About = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" className="page-title" gutterBottom>
          About AI Healthcare Bot
        </Typography>

        <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h5" gutterBottom>
                Our Mission
              </Typography>
              <Typography variant="body1" paragraph>
                AI Healthcare Bot was developed with a mission to make preliminary health assessments more accessible to everyone. By leveraging artificial intelligence and machine learning, we aim to help users understand potential health conditions based on their symptoms and provide guidance on when to seek professional medical care.
              </Typography>
              <Typography variant="body1">
                While our tool is not a replacement for professional medical diagnosis, it serves as an educational resource to help users make informed decisions about their health and well-being.
              </Typography>
            </Grid>
            <Grid item xs={12} md={4} sx={{ display: 'flex', justifyContent: 'center' }}>
              <HealthAndSafetyIcon sx={{ fontSize: 180, color: 'primary.light', opacity: 0.8 }} />
            </Grid>
          </Grid>
        </Paper>

        <Typography variant="h5" gutterBottom sx={{ mt: 6, mb: 3 }}>
          How Our Technology Works
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <PsychologyIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Typography variant="h6">
                  AI & Machine Learning
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="body2">
                Our system uses advanced machine learning algorithms trained on extensive medical datasets. We employ classification models that have been trained to recognize patterns between symptoms and potential diseases, allowing for accurate predictions based on user inputs.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <DataObjectIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Typography variant="h6">
                  Data Processing
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="body2">
                When you input symptoms, our system processes this information through our trained model. The model analyzes the combination of symptoms, their severity, and their relationships to generate a list of potential conditions ranked by probability.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <SecurityIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Typography variant="h6">
                  Privacy & Security
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="body2">
                We prioritize your privacy and security. All symptom data is processed securely, and we do not store personal health information. Our system is designed with privacy-by-design principles, ensuring your health information remains confidential.
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Typography variant="h5" gutterBottom sx={{ mt: 6, mb: 3 }}>
          Frequently Asked Questions
        </Typography>

        <Box sx={{ mb: 6 }}>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle1" fontWeight="medium">
                How accurate are the predictions?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2">
                Our AI model has been trained on medical datasets and can provide reasonably accurate predictions based on the symptoms you input. However, it's important to understand that no AI system can replace a proper medical diagnosis by a healthcare professional. The accuracy of predictions also depends on the completeness and accuracy of the symptoms you provide.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle1" fontWeight="medium">
                Is my health data kept private?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2">
                Yes, we take your privacy seriously. We do not store personal health information, and all data processing is done securely. Your symptom inputs are used only to generate predictions and are not linked to any personally identifiable information.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle1" fontWeight="medium">
                Should I rely on this tool instead of seeing a doctor?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2">
                No, this tool is designed to be informational only and should not replace professional medical advice, diagnosis, or treatment. It can help you understand potential conditions based on your symptoms, but you should always consult with a healthcare professional for proper diagnosis and treatment.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle1" fontWeight="medium">
                How does the AI model make predictions?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2">
                Our AI model uses machine learning algorithms that have been trained on medical datasets containing symptom-disease relationships. When you input your symptoms, the model analyzes the pattern and compares it to patterns it has learned during training to identify potential matches. It then ranks these matches based on probability and provides you with the most likely conditions.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle1" fontWeight="medium">
                Can I use this for emergency medical situations?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2">
                No, this tool is not designed for emergency situations. If you are experiencing severe symptoms such as chest pain, difficulty breathing, severe bleeding, or any other emergency condition, please seek immediate medical attention by calling emergency services or going to the nearest emergency room.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </Box>

        <Box className="disclaimer">
          <Typography variant="subtitle2" gutterBottom fontWeight="bold">
            Medical Disclaimer
          </Typography>
          <Typography variant="body2">
            This application is designed for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default About;
