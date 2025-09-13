const router = require('express').Router()
const productController = require('../controllers/productController')

router.get('/all', productController.getAllProducts)
router.post('/create', productController.createProduct)
router.put('/update/:id', productController.updateProduct)
router.delete('/delete/:id', productController.deleteProduct)
router.get('/:id', productController.getProductById)
router.get('/category/:categoryId', productController.getProductByCategoryId)

module.exports = router