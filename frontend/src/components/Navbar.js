import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Badge,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useScrollTrigger,
  Slide,
} from '@mui/material';
import { ShoppingCart, Menu as MenuIcon, Close, LocalCafe } from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

function HideOnScroll(props) {
  const { children } = props;
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

const Navbar = () => {
  const { getCartItemsCount } = useCart();
  const navigate = useNavigate();
  const cartItemsCount = getCartItemsCount();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    { text: 'Home', path: '/' },
    { text: 'Menu', path: '/menu' },
    
  ];

  const drawer = (
    <Box sx={{ textAlign: 'center', pt: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 2, mb: 2 }}>
        <Typography variant="h6" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 600 }}>
          Delights...
        </Typography>
        <IconButton onClick={handleDrawerToggle}>
          <Close />
        </IconButton>
      </Box>
      <List>
        {menuItems.map((item) => (
          <ListItem 
            key={item.text} 
            onClick={() => {
              navigate(item.path);
              handleDrawerToggle();
            }}
            sx={{ 
              cursor: 'pointer',
              '&:hover': {
                backgroundColor: '#F8E9E9',
              }
            }}
          >
            <ListItemText 
              primary={item.text} 
              primaryTypographyProps={{ 
                fontFamily: '"Inter", sans-serif',
                fontWeight: 500,
                textAlign: 'center'
              }} 
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <HideOnScroll>
        <AppBar position="fixed">
          <Container maxWidth="lg">
            <Toolbar sx={{ py: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                <LocalCafe sx={{ mr: 1, fontSize: 28, color: '#D4A5A5' }} />
                <Typography
                  variant="h5"
                  component="div"
                  sx={{ 
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: '"Cormorant Garamond", serif',
                    background: 'linear-gradient(135deg, #5D4037 0%, #815A5A 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                  }}
                  onClick={() => navigate('/')}
                >
                  Delights
                </Typography>
              </Box>
              
              {/* Desktop Menu */}
              <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
                {menuItems.map((item) => (
                  <Button 
                    key={item.text}
                    onClick={() => navigate(item.path)}
                    sx={{ 
                      fontWeight: 500,
                      color: '#5D4037',
                      fontSize: '1rem',
                      '&:hover': {
                        backgroundColor: 'rgba(212, 165, 165, 0.1)',
                      }
                    }}
                  >
                    {item.text}
                  </Button>
                ))}
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', ml: 2 }}>
                <IconButton 
                  onClick={() => navigate('/checkout')}
                  sx={{ 
                    color: '#5D4037',
                    '&:hover': {
                      backgroundColor: 'rgba(212, 165, 165, 0.1)',
                    }
                  }}
                >
                  <Badge badgeContent={cartItemsCount} color="primary">
                    <ShoppingCart />
                  </Badge>
                </IconButton>

                {/* Mobile menu button */}
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ ml: 1, display: { md: 'none' } }}
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </HideOnScroll>

      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: 240,
            backgroundColor: '#FFFDFD',
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;