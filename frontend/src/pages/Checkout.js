import React, { useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Box,
  Divider,
  Stepper,
  Step,
  StepLabel,
  Paper,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material';
import { 
  CreditCard, 
  LocalShipping, 
  Person,
  Delete,
  Add,
  Remove 
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cart, getCartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const [activeStep, setActiveStep] = useState(0);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    email: '',
    phone: ''
  });

  const steps = ['Cart Review', 'Shipping Details', 'Payment'];

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      setOrderConfirmed(true);
      clearCart();
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(productId, newQuantity);
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };

  const handleInputChange = (field, value) => {
    setCustomerInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (orderConfirmed) {
    window.location.href = '/confirmation';
    return null;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4, pt: 12 }}> 
      <Typography variant="h2" component="h1" gutterBottom align="center">
        Checkout
      </Typography>

      <Stepper activeStep={activeStep} sx={{ mb: 6 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Grid container spacing={4}>
        {/* Main Content */}
        <Grid item xs={12} md={8}>
          {activeStep === 0 && (
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5">
                    Shopping Cart ({cart.items.length} {cart.items.length === 1 ? 'item' : 'items'})
                  </Typography>
                  {cart.items.length > 0 && (
                    <Button 
                      color="error" 
                      onClick={clearCart}
                      size="small"
                    >
                      Clear All
                    </Button>
                  )}
                </Box>

                {cart.items.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      Your cart is empty
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Add some delicious desserts to get started
                    </Typography>
                    <Button 
                      variant="contained" 
                      href="/menu"
                      sx={{ mt: 2 }}
                    >
                      Browse Menu
                    </Button>
                  </Box>
                ) : (
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Product</TableCell>
                          <TableCell align="center">Quantity</TableCell>
                          <TableCell align="right">Price</TableCell>
                          <TableCell align="right">Total</TableCell>
                          <TableCell align="center">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {cart.items.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Box
                                  sx={{
                                    width: 60,
                                    height: 60,
                                    borderRadius: 1,
                                    background: `linear-gradient(135deg, #EFEBE9 0%, #D7CCC8 100%)`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    mr: 2,
                                  }}
                                >
                                  <Typography variant="caption" sx={{ color: '#5D4037', fontWeight: 600 }}>
                                    {item.name.split(' ').map(word => word[0]).join('')}
                                  </Typography>
                                </Box>
                                <Box>
                                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                    {item.name}
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    ${item.price}
                                  </Typography>
                                </Box>
                              </Box>
                            </TableCell>
                            <TableCell align="center">
                              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <IconButton 
                                  size="small" 
                                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                >
                                  <Remove />
                                </IconButton>
                                <TextField
                                  value={item.quantity}
                                  size="small"
                                  sx={{ 
                                    width: 60, 
                                    mx: 1,
                                    '& .MuiInputBase-input': { 
                                      textAlign: 'center',
                                      py: 0.5
                                    }
                                  }}
                                  inputProps={{ 
                                    min: 1,
                                    style: { textAlign: 'center' }
                                  }}
                                  onChange={(e) => {
                                    const newQuantity = parseInt(e.target.value) || 1;
                                    handleQuantityChange(item.id, newQuantity);
                                  }}
                                />
                                <IconButton 
                                  size="small" 
                                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                >
                                  <Add />
                                </IconButton>
                              </Box>
                            </TableCell>
                            <TableCell align="right">
                              <Typography variant="body1">
                                ${item.price}
                              </Typography>
                            </TableCell>
                            <TableCell align="right">
                              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                ${(item.price * item.quantity).toFixed(2)}
                              </Typography>
                            </TableCell>
                            <TableCell align="center">
                              <IconButton 
                                color="error" 
                                onClick={() => handleRemoveItem(item.id)}
                                sx={{
                                  '&:hover': {
                                    backgroundColor: 'error.light',
                                    color: 'white'
                                  }
                                }}
                              >
                                <Delete />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
              </CardContent>
            </Card>
          )}

          {activeStep === 1 && (
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <Person /> Shipping Information
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth 
                      label="First Name" 
                      variant="outlined" 
                      value={customerInfo.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth 
                      label="Last Name" 
                      variant="outlined" 
                      value={customerInfo.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField 
                      fullWidth 
                      label="Email Address" 
                      variant="outlined" 
                      type="email"
                      value={customerInfo.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField 
                      fullWidth 
                      label="Phone Number" 
                      variant="outlined" 
                      value={customerInfo.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField 
                      fullWidth 
                      label="Address" 
                      variant="outlined" 
                      value={customerInfo.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth 
                      label="City" 
                      variant="outlined" 
                      value={customerInfo.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth 
                      label="ZIP Code" 
                      variant="outlined" 
                      value={customerInfo.zipCode}
                      onChange={(e) => handleInputChange('zipCode', e.target.value)}
                      required
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          )}

          {activeStep === 2 && (
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <CreditCard /> Payment Details
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Card Number" variant="outlined" placeholder="1234 5678 9012 3456" required />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Expiry Date" variant="outlined" placeholder="MM/YY" required />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="CVV" variant="outlined" placeholder="123" required />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Cardholder Name" variant="outlined" required />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          )}
        </Grid>

        {/* Order Summary */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, position: 'sticky', top: 100 }}>
            <Typography variant="h6" gutterBottom sx={{ pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
              Order Summary
            </Typography>
            
            {cart.items.map((item) => (
              <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, pt: 2 }}>
                <Typography variant="body2">
                  {item.name} × {item.quantity}
                </Typography>
                <Typography variant="body2" fontWeight="500">
                  ${(item.price * item.quantity).toFixed(2)}
                </Typography>
              </Box>
            ))}
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, mt: 2 }}>
              <Typography>Subtotal</Typography>
              <Typography>${getCartTotal().toFixed(2)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography>Shipping</Typography>
              <Typography color="success.main">FREE</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography>Tax</Typography>
              <Typography>${(getCartTotal() * 0.08).toFixed(2)}</Typography>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h6" color="primary.main">
                ${(getCartTotal() * 1.08).toFixed(2)}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
              {activeStep > 0 && (
                <Button variant="outlined" onClick={handleBack} fullWidth>
                  Back
                </Button>
              )}
              <Button 
                variant="contained" 
                onClick={handleNext} 
                fullWidth
                disabled={cart.items.length === 0}
                size="large"
              >
                {activeStep === steps.length - 1 ? 'Complete Order' : 'Continue to Shipping'}
              </Button>
              
              {activeStep === 0 && cart.items.length > 0 && (
                <Button 
                  variant="text" 
                  href="/menu"
                  fullWidth
                >
                  Continue Shopping
                </Button>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Checkout;