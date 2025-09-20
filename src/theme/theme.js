// import { createTheme } from '@mui/material/styles';

// // Zain brand colors based on your design
// const colors = {
//   primary: {
//     main: '#e6007e', // Zain pink/magenta
//     light: '#ff4da6',
//     dark: '#b30060',
//     contrastText: '#ffffff',
//   },
//   secondary: {
//     main: '#6e2e9d', // Purple gradient color
//     light: '#9c5fd1',
//     dark: '#4f2565',
//     contrastText: '#ffffff',
//   },
//   background: {
//     default: '#ffffff',
//     paper: '#ffffff',
//     gradient: 'radial-gradient(50% 50% at 0% 0%, rgba(110,46,157,1) 8%, rgba(79,37,101,1) 91%)',
//   },
//   text: {
//     primary: '#000000',
//     secondary: '#4d4d4d',
//     disabled: '#979797',
//     hint: '#3b3a3a',
//   },
//   grey: {
//     50: '#f5f5f5',
//     100: '#eeeeee',
//     200: '#e0e0e0',
//     300: '#d7d7d7',
//     400: '#979797',
//     500: '#494949',
//     600: '#3b3a3a',
//     700: '#2c2c2c',
//     800: '#1d1d1d',
//     900: '#0e0e0e',
//   },
//   error: {
//     main: '#f44336',
//     light: '#e57373',
//     dark: '#d32f2f',
//   },
//   warning: {
//     main: '#ff9800',
//     light: '#ffb74d',
//     dark: '#f57c00',
//   },
//   info: {
//     main: '#2196f3',
//     light: '#64b5f6',
//     dark: '#1976d2',
//   },
//   success: {
//     main: '#4caf50',
//     light: '#81c784',
//     dark: '#388e3c',
//   },
// };

// // Typography configuration matching Zain font
// const typography = {
//   fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//   h1: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 700,
//     fontSize: '2.5rem',
//     lineHeight: 1.2,
//   },
//   h2: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 700,
//     fontSize: '2rem',
//     lineHeight: 1.3,
//   },
//   h3: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 700,
//     fontSize: '1.75rem',
//     lineHeight: 1.4,
//   },
//   h4: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 700,
//     fontSize: '1.5rem',
//     lineHeight: 1.4,
//   },
//   h5: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 700,
//     fontSize: '1.25rem',
//     lineHeight: 1.5,
//   },
//   h6: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 700,
//     fontSize: '1rem',
//     lineHeight: 1.6,
//   },
//   subtitle1: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 400,
//     fontSize: '1rem',
//     lineHeight: 1.75,
//   },
//   subtitle2: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 500,
//     fontSize: '0.875rem',
//     lineHeight: 1.57,
//   },
//   body1: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 400,
//     fontSize: '1rem',
//     lineHeight: 1.5,
//   },
//   body2: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 400,
//     fontSize: '0.875rem',
//     lineHeight: 1.43,
//   },
//   button: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 700,
//     fontSize: '0.875rem',
//     lineHeight: 1.75,
//     textTransform: 'none',
//   },
//   caption: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 400,
//     fontSize: '0.75rem',
//     lineHeight: 1.66,
//   },
//   overline: {
//     fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//     fontWeight: 400,
//     fontSize: '0.75rem',
//     lineHeight: 2.66,
//     textTransform: 'uppercase',
//   },
// };

// // Component customizations
// const components = {
//   MuiButton: {
//     styleOverrides: {
//       root: {
//         borderRadius: '7px',
//         fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//         fontWeight: 700,
//         textTransform: 'none',
//         boxShadow: 'none',
//         '&:hover': {
//           boxShadow: 'none',
//         },
//       },
//       containedPrimary: {
//         backgroundColor: colors.primary.main,
//         color: colors.primary.contrastText,
//         '&:hover': {
//           backgroundColor: 'rgba(230, 0, 126, 0.9)',
//         },
//       },
//       outlined: {
//         borderColor: colors.grey[300],
//         color: colors.grey[500],
//         '&:hover': {
//           backgroundColor: colors.grey[50],
//           borderColor: colors.grey[400],
//         },
//       },
//     },
//   },
//   MuiTextField: {
//     styleOverrides: {
//       root: {
//         '& .MuiOutlinedInput-root': {
//           borderRadius: '7px',
//           backgroundColor: '#ffffff',
//           '& fieldset': {
//             borderColor: colors.grey[400],
//             borderWidth: '0.42px',
//           },
//           '&:hover fieldset': {
//             borderColor: colors.grey[500],
//           },
//           '&.Mui-focused fieldset': {
//             borderColor: colors.primary.main,
//             borderWidth: '1px',
//           },
//         },
//         '& .MuiInputLabel-root': {
//           fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//           fontWeight: 700,
//           color: colors.text.hint,
//           fontSize: '15px',
//           '&.Mui-focused': {
//             color: colors.primary.main,
//           },
//         },
//         '& .MuiOutlinedInput-input': {
//           fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//           fontSize: '14px',
//           padding: '12px 14px',
//         },
//       },
//     },
//   },
//   MuiTypography: {
//     styleOverrides: {
//       root: {
//         fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//       },
//     },
//   },
//   MuiPaper: {
//     styleOverrides: {
//       root: {
//         boxShadow: 'none',
//       },
//     },
//   },
//   MuiContainer: {
//     styleOverrides: {
//       root: {
//         paddingLeft: '0px',
//         paddingRight: '0px',
//       },
//     },
//   },
//   MuiBox: {
//     styleOverrides: {
//       root: {
//         fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
//       },
//     },
//   },
// };

// // Breakpoints for responsive design
// const breakpoints = {
//   values: {
//     xs: 0,
//     sm: 600,
//     md: 900,
//     lg: 1200,
//     xl: 1536,
//   },
// };

// // Spacing configuration
// const spacing = 8;

// // Shape configuration
// const shape = {
//   borderRadius: 7,
// };

// // Create the theme
// const theme = createTheme({
//   palette: {
//     mode: 'light',
//     primary: colors.primary,
//     secondary: colors.secondary,
//     background: colors.background,
//     text: colors.text,
//     grey: colors.grey,
//     error: colors.error,
//     warning: colors.warning,
//     info: colors.info,
//     success: colors.success,
//   },
//   typography,
//   components,
//   breakpoints,
//   spacing,
//   shape,
// });

// export default theme;

import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Box, Typography, Button, TextField, Container } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';

// Zain brand colors based on your design
const colors = {
  primary: {
    main: '#e6007e', // Zain pink/magenta
    light: '#ff4da6',
    dark: '#b30060',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#6e2e9d', // Purple gradient color
    light: '#9c5fd1',
    dark: '#4f2565',
    contrastText: '#ffffff',
  },
  background: {
    default: '#ffffff',
    paper: '#ffffff',
    gradient: 'radial-gradient(50% 50% at 0% 0%, rgba(110,46,157,1) 8%, rgba(79,37,101,1) 91%)',
  },
  text: {
    primary: '#000000',
    secondary: '#4d4d4d',
    disabled: '#979797',
    hint: '#3b3a3a',
  },
  grey: {
    50: '#f5f5f5',
    100: '#eeeeee',
    200: '#e0e0e0',
    300: '#d7d7d7',
    400: '#979797',
    500: '#494949',
    600: '#3b3a3a',
    700: '#2c2c2c',
    800: '#1d1d1d',
    900: '#0e0e0e',
  },
  error: {
    main: '#f44336',
    light: '#e57373',
    dark: '#d32f2f',
  },
  warning: {
    main: '#ff9800',
    light: '#ffb74d',
    dark: '#f57c00',
  },
  info: {
    main: '#2196f3',
    light: '#64b5f6',
    dark: '#1976d2',
  },
  success: {
    main: '#4caf50',
    light: '#81c784',
    dark: '#388e3c',
  },
};

// Typography configuration matching Zain font
const typography = {
  fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
  h1: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 700,
    fontSize: '2.5rem',
    lineHeight: 1.2,
  },
  h2: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 700,
    fontSize: '2rem',
    lineHeight: 1.3,
  },
  h3: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 700,
    fontSize: '1.75rem',
    lineHeight: 1.4,
  },
  h4: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 700,
    fontSize: '1.5rem',
    lineHeight: 1.4,
  },
  h5: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 700,
    fontSize: '1.25rem',
    lineHeight: 1.5,
  },
  h6: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 700,
    fontSize: '1rem',
    lineHeight: 1.6,
  },
  subtitle1: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '1rem',
    lineHeight: 1.75,
  },
  subtitle2: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 500,
    fontSize: '0.875rem',
    lineHeight: 1.57,
  },
  body1: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '1rem',
    lineHeight: 1.5,
  },
  body2: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '0.875rem',
    lineHeight: 1.43,
  },
  button: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 700,
    fontSize: '0.875rem',
    lineHeight: 1.75,
    textTransform: 'none',
  },
  caption: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '0.75rem',
    lineHeight: 1.66,
  },
  overline: {
    fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '0.75rem',
    lineHeight: 2.66,
    textTransform: 'uppercase',
  },
};

// Component customizations
const components = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: '7px',
        fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
        fontWeight: 700,
        textTransform: 'none',
        boxShadow: 'none',
        '&:hover': {
          boxShadow: 'none',
        },
      },
      containedPrimary: {
        backgroundColor: colors.primary.main,
        color: colors.primary.contrastText,
        '&:hover': {
          backgroundColor: 'rgba(230, 0, 126, 0.9)',
        },
      },
      outlined: {
        borderColor: colors.grey[300],
        color: colors.grey[500],
        '&:hover': {
          backgroundColor: colors.grey[50],
          borderColor: colors.grey[400],
        },
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: '7px',
          backgroundColor: '#ffffff',
          '& fieldset': {
            borderColor: colors.grey[400],
            borderWidth: '0.42px',
          },
          '&:hover fieldset': {
            borderColor: colors.grey[500],
          },
          '&.Mui-focused fieldset': {
            borderColor: colors.primary.main,
            borderWidth: '1px',
          },
        },
        '& .MuiInputLabel-root': {
          fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
          fontWeight: 700,
          color: colors.text.hint,
          fontSize: '15px',
          '&.Mui-focused': {
            color: colors.primary.main,
          },
        },
        '& .MuiOutlinedInput-input': {
          fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
          fontSize: '14px',
          padding: '12px 14px',
        },
      },
    },
  },
  MuiTypography: {
    styleOverrides: {
      root: {
        fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        boxShadow: 'none',
      },
    },
  },
  MuiContainer: {
    styleOverrides: {
      root: {
        paddingLeft: '0px',
        paddingRight: '0px',
      },
    },
  },
  MuiBox: {
    styleOverrides: {
      root: {
        fontFamily: '"Zain", "Helvetica", "Arial", sans-serif',
      },
    },
  },
};

// Create the theme
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: colors.primary,
    secondary: colors.secondary,
    background: colors.background,
    text: colors.text,
    grey: colors.grey,
    error: colors.error,
    warning: colors.warning,
    info: colors.info,
    success: colors.success,
  },
  typography,
  components,
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  spacing: 8,
  shape: {
    borderRadius: 7,
  },
});
export default theme