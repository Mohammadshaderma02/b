import { Box, Button, TextField, Typography } from "@mui/material";
import React from "react";

// Test component to verify theme is working
export const ThemeTest = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h1" sx={{ mb: 2 }}>
        H1 - Should be Zain-Bold 31.2px
      </Typography>
      
      <Typography variant="h2" sx={{ mb: 2 }}>
        H2 - Should be Zain-Bold 15px
      </Typography>
      
      <Typography variant="body1" sx={{ mb: 2 }}>
        Body1 - Should be Zain-Regular 16px
      </Typography>
      
      <Typography variant="body2" sx={{ mb: 2 }}>
        Body2 - Should be Zain-Regular 11px
      </Typography>
      
      <TextField 
        label="Test Field" 
        variant="outlined" 
        sx={{ mb: 2, display: 'block' }}
      />
      
      <Button variant="contained" color="primary">
        Primary Button - Should be #e6007e
      </Button>
    </Box>
  );
};