import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
} from '@mui/material';
import { 
  LocalCafe, 
  Cake, 
  LocalShipping, 
  Star,
  ArrowForward,
  Favorite 
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const featuredItems = [
    {
      name: "Signature Croissant",
      description: "Buttery, flaky pastry with delicate layers",
      price: "$4.50",
      image: "https://images.unsplash.com/photo-1612366747681-e4ca6992b1e9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNyb2lzc2FudHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
      category: "Pastry"
    },
    {
      name: "Artisan Coffee Blend",
      description: "Premium roasted beans with rich aroma",
      price: "$5.50",
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
      category: "Coffee"
    },
    {
      name: "Chocolate Eclair",
      description: "Cream-filled pastry with chocolate glaze",
      price: "$6.25",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
      category: "Dessert"
    }
  ];

  return (
    <Box className="home-page">
      {/* Hero Section - Now with proper padding */}
      <Box
        className="hero-section"
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, rgba(255, 253, 253, 0.9) 0%, rgba(248, 233, 233, 0.8) 100%)',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          paddingTop: '80px', // Add padding to account for fixed navbar
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `
              radial-gradient(circle at 20% 80%, rgba(212, 165, 165, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(158, 118, 118, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(248, 233, 233, 0.2) 0%, transparent 50%)
            `,
          }
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Chip 
                label="Since 2024" 
                sx={{ 
                  mb: 3, 
                  backgroundColor: '#F8E9E9',
                  color: '#815A5A',
                  fontWeight: 500,
                  fontSize: '0.9rem',
                  padding: '4px 12px'
                }} 
              />
              <Typography 
                variant="h1" 
                gutterBottom 
                sx={{ 
                  mb: 3,
                  background: 'linear-gradient(135deg, #5D4037 0%, #815A5A 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                           MEET DELIGHTS
     
              </Typography>
              <Typography 
                variant="h4" 
                sx={{ 
                  mb: 4,
                  color: '#815A5A',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  lineHeight: 1.4
                }}
              >
                 WARM & SWEET
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  mb: 5, 
                  fontSize: '1.2rem',
                  color: '#5D4037',
                  lineHeight: 1.7,
                  maxWidth: '500px'
                }}
              >
                 DELIGHTS - a lovely theme packed with everything one restaurant, chocolaterie or pastry shop may need.
              </Typography>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Button 
                  variant="contained" 
                  size="large"
                  endIcon={<ArrowForward />}
                  onClick={() => navigate('/menu')}
                  sx={{ 
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem'
                  }}
                >
                  DISCOVER
                </Button>
                <Button 
                  variant="outlined" 
                  size="large"
                  onClick={() => navigate('/menu')}
                  sx={{ 
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem'
                  }}
                >
                  SHOP NOW
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: '-20px',
                    right: '-20px',
                    bottom: '-20px',
                    left: '-20px',
                    background: 'linear-gradient(135deg, #D4A5A5 0%, #F8E9E9 100%)',
                    borderRadius: '30px',
                    zIndex: 0,
                  }
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1559715745-e1b33a271c8f?w=600&h=700&fit=crop"
                  alt="Dolcino Cafe"
                  sx={{
                    width: '100%',
                    height: '500px',
                    objectFit: 'cover',
                    borderRadius: '20px',
                    position: 'relative',
                    zIndex: 1,
                    boxShadow: '0 20px 60px rgba(129, 90, 90, 0.2)',
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Rest of the Home page content remains the same */}
      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&h=600&fit=crop"
              alt="Coffee Experience"
              sx={{
                width: '100%',
                height: '500px',
                objectFit: 'cover',
                borderRadius: '20px',
                boxShadow: '0 20px 60px rgba(129, 90, 90, 0.15)',
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h2" gutterBottom sx={{ mb: 3 }}>
              Why Choose DELIGHTS
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: '#5D4037', lineHeight: 1.7 }}>
              We believe in creating moments of joy through exquisite flavors and beautiful presentations. Every item is crafted with passion and attention to detail.
            </Typography>
            
            <Grid container spacing={3}>
              {[
                { icon: <LocalCafe sx={{ fontSize: 40, color: '#D4A5A5' }} />, title: "Premium Coffee", description: "Sourced from the finest beans worldwide" },
                { icon: <Cake sx={{ fontSize: 40, color: '#D4A5A5' }} />, title: "Artisan Pastries", description: "Freshly baked daily with love" },
                { icon: <LocalShipping sx={{ fontSize: 40, color: '#D4A5A5' }} />, title: "Fast Delivery", description: "Enjoy our treats wherever you are" },
                { icon: <Star sx={{ fontSize: 40, color: '#D4A5A5' }} />, title: "5-Star Quality", description: "Consistently excellent experience" },
              ].map((feature, index) => (
                <Grid item xs={6} key={index}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    {feature.icon}
                    <Typography variant="h6" sx={{ mt: 1, mb: 0.5, color: '#5D4037' }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#815A5A' }}>
                      {feature.description}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>

      {/* Featured Items Section */}
      <Box sx={{ backgroundColor: '#F8E9E9', py: 12 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" textAlign="center" gutterBottom sx={{ mb: 2 }}>
            Featured Delights
          </Typography>
          <Typography variant="h5" textAlign="center" sx={{ mb: 6, color: '#815A5A', fontWeight: 400 }}>
            Discover our most loved creations
          </Typography>
          
          <Grid container spacing={4}>
            {featuredItems.map((item, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{ textAlign: 'center' }}>
                  <CardMedia
                    component="img"
                    height="250"
                    image={item.image}
                    alt={item.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent sx={{ p: 3 }}>
                    <Chip 
                      label={item.category} 
                      size="small" 
                      sx={{ 
                        mb: 2, 
                        backgroundColor: '#FFF5F5',
                        color: '#815A5A',
                        fontWeight: 500
                      }} 
                    />
                    <Typography variant="h5" gutterBottom sx={{ color: '#5D4037' }}>
                      {item.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: '40px' }}>
                      {item.description}
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="h6" sx={{ color: '#D4A5A5', fontWeight: 600 }}>
                        {item.price}
                      </Typography>
                      <Button size="small" sx={{ color: '#D4A5A5' }}>
                        <Favorite />
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Button 
              variant="outlined" 
              size="large"
              onClick={() => navigate('/menu')}
              endIcon={<ArrowForward />}
            >
              View Full Menu
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;