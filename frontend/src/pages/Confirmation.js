import React from 'react';
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Grid,
  Divider,
} from '@mui/material';
import { CheckCircle, LocalShipping, Email, Phone } from '@mui/icons-material';

const Confirmation = () => {
  const orderInfo = {
    orderId: 'STH-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
    estimatedDelivery: '30-45 minutes',
    deliveryAddress: '123 Gourmet Avenue, Culinary District',
    customerEmail: 'customer@example.com',
    customerPhone: '(555) 123-4567',
    orderTime: new Date().toLocaleString(),
  };

  return (
    <Container maxWidth="md" sx={{ py: 6, pt: 12 }}> 
      <Card sx={{ textAlign: 'center', py: 4, background: 'linear-gradient(135deg, #FFFFFF 0%, #F8F6F4 100%)' }}>
        <CardContent>
          <Box sx={{ mb: 3 }}>
            <CheckCircle sx={{ fontSize: 80, color: 'success.main' }} />
          </Box>

          <Typography variant="h3" component="h1" gutterBottom color="success.main" sx={{ fontWeight: 700 }}>
            Order Confirmed
          </Typography>

          <Typography variant="h6" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
            Thank you for your order. Your desserts are being prepared with care.
          </Typography>

          <Box sx={{ 
            display: 'inline-block', 
            px: 3, 
            py: 1, 
            bgcolor: 'primary.main', 
            borderRadius: 2,
            mb: 4
          }}>
            <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
              Order #: {orderInfo.orderId}
            </Typography>
          </Box>

          <Grid container spacing={4} sx={{ mt: 2, mb: 4, textAlign: 'left' }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <LocalShipping sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Delivery Information
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {orderInfo.deliveryAddress}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 500, mt: 1 }}>
                    Estimated: {orderInfo.estimatedDelivery}
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                <Box sx={{ mr: 2 }}>
                  <Email sx={{ fontSize: 32, color: 'primary.main' }} />
                  <Phone sx={{ fontSize: 32, color: 'primary.main', mt: 1 }} />
                </Box>
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Contact Details
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {orderInfo.customerEmail}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {orderInfo.customerPhone}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ my: 4 }} />

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mt: 4 }}>
            <Button variant="contained" size="large" startIcon={<LocalShipping />}>
              Track Your Order
            </Button>
            <Button variant="outlined" size="large" href="/menu">
              Order Again
            </Button>
          </Box>

          <Typography variant="body2" sx={{ mt: 4, color: 'text.secondary', fontStyle: 'italic' }}>
            Order placed on {orderInfo.orderTime}. You will receive an email confirmation shortly.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Confirmation;