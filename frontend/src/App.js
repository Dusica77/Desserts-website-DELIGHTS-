import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import { CartProvider } from './context/CartContext';

// Enhanced Pink & White Cafe Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#D4A5A5', // Soft Pink
      light: '#F8E9E9', // Light Pink
      dark: '#C48F8F',  // Medium Pink
    },
    secondary: {
      main: '#9E7676', // Dusty Rose
      light: '#F5F0F0', // Off White
      dark: '#815A5A',  // Deep Rose
    },
    background: {
      default: '#FFFDFD',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#5D4037', // Warm Brown
      secondary: '#815A5A', // Dusty Rose
    },
  },
  typography: {
    fontFamily: '"Cormorant Garamond", "Playfair Display", serif',
    h1: {
      fontWeight: 700,
      fontSize: '4rem',
      color: '#5D4037',
      lineHeight: 1.1,
    },
    h2: {
      fontWeight: 600,
      fontSize: '3rem',
      color: '#5D4037',
      lineHeight: 1.2,
    },
    h3: {
      fontWeight: 600,
      fontSize: '2.5rem',
      color: '#5D4037',
    },
    h4: {
      fontWeight: 500,
      fontSize: '1.8rem',
      color: '#815A5A',
    },
    h5: {
      fontWeight: 500,
      fontSize: '1.4rem',
      color: '#815A5A',
    },
    body1: {
      fontFamily: '"Inter", sans-serif',
      fontSize: '1.1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontFamily: '"Inter", sans-serif',
      fontSize: '1rem',
    },
    button: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 500,
      fontSize: '1rem',
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '30px',
          textTransform: 'none',
          fontWeight: 500,
          padding: '12px 32px',
          fontSize: '1rem',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #D4A5A5 0%, #C48F8F 100%)',
          boxShadow: '0 4px 20px rgba(212, 165, 165, 0.3)',
          color: 'white',
          '&:hover': {
            background: 'linear-gradient(135deg, #C48F8F 0%, #B37979 100%)',
            boxShadow: '0 6px 25px rgba(212, 165, 165, 0.4)',
          },
        },
        outlined: {
          borderColor: '#D4A5A5',
          color: '#815A5A',
          borderWidth: '2px',
          '&:hover': {
            borderColor: '#C48F8F',
            backgroundColor: 'rgba(212, 165, 165, 0.04)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '20px',
          boxShadow: '0 8px 40px rgba(129, 90, 90, 0.08)',
          border: '1px solid #F8E9E9',
          transition: 'all 0.4s ease',
          overflow: 'hidden',
          '&:hover': {
            boxShadow: '0 15px 50px rgba(129, 90, 90, 0.12)',
            transform: 'translateY(-8px)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255, 253, 253, 0.95)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 2px 20px rgba(129, 90, 90, 0.1)',
          color: '#5D4037',
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: '80px !important', // Increased toolbar height
          '@media (min-width: 600px)': {
            minHeight: '80px !important',
          },
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CartProvider>
        <CssBaseline />
        <Router>
          <div className="App" style={{ 
            backgroundColor: '#FFFDFD',
            minHeight: '100vh',
            backgroundImage: 'radial-gradient(#F8E9E9 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}>
            <Navbar />
            {/* Main content with padding to account for fixed navbar */}
            <main style={{ paddingTop: '80px', minHeight: 'calc(100vh - 80px)' }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/confirmation" element={<Confirmation />} />
              </Routes>
            </main>
          </div>
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;