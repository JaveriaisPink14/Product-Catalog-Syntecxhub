const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Auth middleware
const auth = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    if (apiKey === '12345') next();
    else res.status(401).json({ error: 'Unauthorized' });
};

router.post('/', auth, productController.createProduct);
router.get('/', productController.getProducts);
router.get('/:id', productController.getProductById);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
