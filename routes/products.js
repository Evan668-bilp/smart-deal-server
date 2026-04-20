const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  changeProductStatus
} = require('../controllers/products');

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);
router.patch('/status/:id/:status', changeProductStatus);   // স্পেক অনুসারে adjusted

module.exports = router;






// OIgRsFAcu4UgPeRG


// tahermahmudevan_db_user



// mongodb://atlas-sql-69c4231dd8eaef210d044142-wlp1jn.a.query.mongodb.net/myVirtualDatabase?ssl=true&authSource=admin



// yS2zT-KUU4Ck9-b





// MONGO_URI=mongodb+srv://tahermahmudevan_db_user:yS2zT-KUU4Ck9-b@cluster0.xxxxx.mongodb.net/smartdeals?retryWrites=true&w=majority
// PORT=5000



// mongodb+srv://tahermahmudevan_db_user:<db_password>@cluster0.myu9s9z.mongodb.net/?appName=Cluster0