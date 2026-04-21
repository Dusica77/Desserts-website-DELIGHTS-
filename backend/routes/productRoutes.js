const express = require('express');
const router = express.Router();
const {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    getProductsByCategory,
    updateStockStatus,
    getFeaturedProducts,
    searchProducts,
    getAllCategories,
    bulkCreateProducts
} = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/auth');

// Public routes
router.get('/', getAllProducts);
router.get('/featured', getFeaturedProducts);
router.get('/categories/all', getAllCategories);
router.get('/search/:query', searchProducts);
router.get('/category/:category', getProductsByCategory);
router.get('/:id', getProductById);

// Admin only routes
router.post('/', protect, adminOnly, createProduct);
router.post('/bulk', protect, adminOnly, bulkCreateProducts);
router.put('/:id', protect, adminOnly, updateProduct);
router.patch('/:id/stock', protect, adminOnly, updateStockStatus);
router.delete('/:id', protect, adminOnly, deleteProduct);

module.exports = router;