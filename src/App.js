import React from 'react';
import HomePage from './pages/HomePage';
import { CssBaseline, Box } from '@mui/material';

function App() {
  return (
    // 1. CssBaseline applies global resets
    <>
      <CssBaseline />

      {/* Outer Box: Covers the full screen, sits on top of the <body> background image. */}
      <Box
        sx={{
          // Ensure the box covers the full viewport height and width
          minHeight: '100vh',
          width: '100vw',
          overflowX: 'hidden',
          padding: 0,
          margin: 0,
          
          // CRITICAL: We ensure NO background color is applied here.
          // Your content (HomePage) will now sit directly on the image.
        }}
      >
          {/* Inner Box (Content Wrapper): Simply contains the HomePage content. */}
          <Box
              sx={{
                  minHeight: '100vh',
                  margin: 0,
                  padding: 0,
              }}
          >
              <HomePage />
          </Box>
      </Box>
    </>
  );
}

export default App;