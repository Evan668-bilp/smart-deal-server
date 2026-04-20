const express = require('express');
const router = express.Router();
const {
  getBids,
  createBid,
  deleteBid,
  deleteBidsByProduct,
  changeBidStatus
} = require('../controllers/bids');

router.get('/:email', getBids);
router.post('/', createBid);
router.delete('/:id', deleteBid);
router.delete('/product/:id', deleteBidsByProduct);
router.patch('/status/:id/:status', changeBidStatus);

module.exports = router;