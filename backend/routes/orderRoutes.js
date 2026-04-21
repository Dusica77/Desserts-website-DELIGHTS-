const express = require('express');
const router = express.Router();
const {
    createOrder,
    getOrder,
    getUserOrders,
    updateOrderStatus
} = require('../controllers/orderController');

router.post('/create', createOrder);
router.get('/:orderId', getOrder);
router.get('/', getUserOrders);
router.put('/:orderId/status', updateOrderStatus);

module.exports = router;