import React from 'react';
import { Box, Container, Typography, Link, Grid } from '@mui/material';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: '#f5f5f5',
        borderTop: '1px solid #e0e0e0',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3} justifyContent="space-between">
          <Grid item xs={12} sm={6} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <HealthAndSafetyIcon sx={{ mr: 1, color: '#1976d2' }} />
              <Typography variant="h6" color="primary" fontWeight="bold">
                AI HEALTHCARE
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              An AI-powered disease prediction system based on symptoms.
            </Typography>
          </Grid>
          
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Quick Links
            </Typography>
            <Link href="/" color="inherit" display="block" sx={{ mb: 1 }}>Home</Link>
            <Link href="/symptom-checker" color="inherit" display="block" sx={{ mb: 1 }}>Symptom Checker</Link>
            <Link href="/about" color="inherit" display="block" sx={{ mb: 1 }}>About</Link>
          </Grid>
          
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Disclaimer
            </Typography>
            <Typography variant="body2" color="text.secondary">
              This application is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.
            </Typography>
          </Grid>
        </Grid>
        
        <Box mt={3} pt={3} borderTop={1} borderColor="divider">
          <Typography variant="body2" color="text.secondary" align="center">
            {'© '}
            {new Date().getFullYear()}
            {' AI Healthcare Bot. All rights reserved.'}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
