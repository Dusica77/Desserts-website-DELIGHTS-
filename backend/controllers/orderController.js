const Order = require('../models/Order');
const Cart = require('../models/Cart');

// Generate unique order ID
const generateOrderId = () => {
    return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6).toUpperCase();
};

// Create new order
exports.createOrder = async (req, res) => {
    try {
        const { userId = 'guest', customer, paymentMethod, cartData } = req.body;
        
        // Validate required fields
        if (!customer || !customer.name || !customer.email) {
            return res.status(400).json({
                success: false,
                message: 'Customer name and email are required'
            });
        }
        
        // Get cart data if not provided
        let items = cartData?.items || [];
        let subtotal = cartData?.subtotal || 0;
        let tax = cartData?.tax || 0;
        let total = cartData?.total || 0;
        
        if (items.length === 0) {
            const cart = await Cart.findOne({ userId });
            if (cart && cart.items.length > 0) {
                items = cart.items;
                subtotal = cart.subtotal;
                tax = cart.tax;
                total = cart.total;
            }
        }
        
        if (items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Cart is empty'
            });
        }
        
        const order = new Order({
            orderId: generateOrderId(),
            userId,
            customer,
            items: items.map(item => ({
                productId: item.productId,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            })),
            subtotal,
            tax,
            shipping: 0,
            total,
            paymentMethod,
            status: 'pending',
            paymentStatus: 'pending'
        });
        
        await order.save();
        
        // Clear the cart after successful order
        await Cart.findOneAndUpdate({ userId }, { items: [] });
        
        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            data: order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get order by ID
exports.getOrder = async (req, res) => {
    try {
        const order = await Order.findOne({ orderId: req.params.orderId });
        
        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get orders by user
exports.getUserOrders = async (req, res) => {
    try {
        const { userId = 'guest', email } = req.query;
        
        let query = {};
        if (userId) query.userId = userId;
        if (email) query['customer.email'] = email;
        
        const orders = await Order.find(query).sort({ createdAt: -1 });
        
        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findOne({ orderId: req.params.orderId });
        
        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }
        
        order.status = status;
        await order.save();
        
        res.status(200).json({
            success: true,
            data: order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};