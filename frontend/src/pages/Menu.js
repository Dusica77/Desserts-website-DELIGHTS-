import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Snackbar,
  Alert,
  Chip,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { AddShoppingCart, Star, Schedule } from '@mui/icons-material';
import { useCart } from '../context/CartContext';

const Menu = () => {
  const [desserts, setDesserts] = useState([]);
  const [filteredDesserts, setFilteredDesserts] = useState([]);
  const [category, setCategory] = useState('all');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const mockDesserts = [
      {
        id: 1,
        name: "Chocolate Lava Cake",
        price: 12.99,
        image: "https://cdn.pixabay.com/photo/2020/05/04/12/02/cake-5128886_1280.jpg",
        description: "Rich dark chocolate cake with a warm molten center, served with vanilla bean ice cream",
        category: "signature",
        preparationTime: "15 min",
        rating: 4.8,
        featured: true
      },
      {
        id: 2,
        name: "Classic Tiramisu",
        price: 9.50,
        image: "https://cdn.pixabay.com/photo/2017/04/18/09/02/tiramisu-2238291_640.jpg",
        description: "Traditional Italian dessert with espresso-soaked ladyfingers and mascarpone cream",
        category: "classic",
        preparationTime: "10 min",
        rating: 4.6,
        featured: false
      },
      {
        id: 3,
        name: "French Macaron Collection",
        price: 18.99,
        image: "https://cdn.pixabay.com/photo/2022/06/29/08/27/macaroon-7291242_640.jpg",
        description: "Assortment of six delicate French macarons in seasonal flavors",
        category: "pastries",
        preparationTime: "5 min",
        rating: 4.9,
        featured: true
      },
      {
        id: 4,
        name: "Warm Brownie Sundae",
        price: 11.99,
        image: "https://cdn.pixabay.com/photo/2020/07/26/12/16/brownie-5439382_640.jpg",
        description: "Freshly baked chocolate brownie topped with artisanal ice cream and hot fudge",
        category: "signature",
        preparationTime: "12 min",
        rating: 4.7,
        featured: false
      },
      {
        id: 5,
        name: "New York Cheesecake",
        price: 8.99,
        image: "https://cdn.pixabay.com/photo/2020/04/07/15/39/yuzu-cheesecake-5013879_1280.jpg",
        description: "Creamy classic cheesecake with graham cracker crust and berry compote",
        category: "classic",
        preparationTime: "8 min",
        rating: 4.5,
        featured: false
      },
      {
        id: 6,
        name: "Seasonal Fruit Tart",
        price: 10.50,
        image: "https://cdn.pixabay.com/photo/2016/03/27/19/23/tart-1283822_1280.jpg",
        description: "Buttery shortcrust filled with pastry cream and fresh seasonal fruits",
        category: "pastries",
        preparationTime: "7 min",
        rating: 4.4,
        featured: false
      }
    ];
    setDesserts(mockDesserts);
    setFilteredDesserts(mockDesserts);
  }, []);

  const handleCategoryChange = (event, newCategory) => {
    if (newCategory !== null) {
      setCategory(newCategory);
      if (newCategory === 'all') {
        setFilteredDesserts(desserts);
      } else {
        setFilteredDesserts(desserts.filter(dessert => dessert.category === newCategory));
      }
    }
  };

  const handleAddToCart = (dessert) => {
    addToCart(dessert);
    setSnackbarOpen(true);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6, pt: 12 }}> 
      <Typography variant="h2" component="h1" gutterBottom align="center" sx={{ mb: 2 }}>
        Our Dessert Collection
      </Typography>
      <Typography variant="h6" color="text.secondary" align="center" sx={{ mb: 6 }}>
        Carefully crafted desserts made with premium ingredients
      </Typography>

      {/* Category Filter */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
        <ToggleButtonGroup
          value={category}
          exclusive
          onChange={handleCategoryChange}
          aria-label="dessert category"
        >
          <ToggleButton value="all" aria-label="all desserts">
            All Items
          </ToggleButton>
          <ToggleButton value="signature" aria-label="signature desserts">
            Signature
          </ToggleButton>
          <ToggleButton value="classic" aria-label="classic desserts">
            Classics
          </ToggleButton>
          <ToggleButton value="pastries" aria-label="pastries">
            Pastries
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
    
      <Grid container spacing={4}>
        {filteredDesserts.map((dessert) => (
          <Grid item key={dessert.id} xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ position: 'relative' }}>
                <CardMedia
                  component="img"
                  height="240"
                  image={dessert.image}
                  alt={dessert.name}
                  sx={{ objectFit: 'cover' }}
                />
                {dessert.featured && (
                  <Chip
                    label="Featured"
                    color="primary"
                    size="small"
                    sx={{ position: 'absolute', top: 16, right: 16 }}
                  />
                )}
              </Box>
              
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
                    {dessert.name}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Star sx={{ fontSize: 18, color: 'warning.main', mr: 0.5 }} />
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {dessert.rating}
                    </Typography>
                  </Box>
                </Box>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
                  {dessert.description}
                </Typography>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Schedule sx={{ fontSize: 16, color: 'text.secondary', mr: 0.5 }} />
                    <Typography variant="caption" color="text.secondary">
                      {dessert.preparationTime}
                    </Typography>
                  </Box>
                  <Typography variant="h6" color="primary.main" sx={{ fontWeight: 600 }}>
                    ${dessert.price}
                  </Typography>
                </Box>
              </CardContent>
              
              <CardActions sx={{ p: 3, pt: 0 }}>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<AddShoppingCart />}
                  onClick={() => handleAddToCart(dessert)}
                  sx={{ py: 1.2 }}
                >
                  Add to Cart
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" onClose={() => setSnackbarOpen(false)}>
          Item added to cart successfully
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Menu;