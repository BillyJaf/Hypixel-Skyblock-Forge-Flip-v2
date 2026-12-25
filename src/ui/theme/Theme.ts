import { createTheme } from '@mui/material/styles';

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      paper: '#1b1b1b',
    },
  },
  components: {
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.09)',
          borderRadius: 10,
          padding: 3,
          gap: 3,
        },
        grouped: {
          border: 0,
          borderRadius: '7px !important',
          margin: 0,
          '&:not(:first-of-type)': {
            borderLeft: 0,
            marginLeft: 0,
          },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '0.8125rem',
          letterSpacing: '0.01em',
          color: 'rgba(255, 255, 255, 0.65)',
          transition:
            'background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            color: 'rgba(255, 255, 255, 0.9)',
          },
          '&.Mui-selected': {
            backgroundColor: '#2c2c2c',
            color: '#ffffff',
            fontWeight: 600,
            boxShadow:
              '0 1px 3px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
          },
          '&.Mui-selected:hover': {
            backgroundColor: '#333333',
          },
        },
        sizeSmall: {
          padding: '5px 12px',
        },
      },
    },
  },
});
