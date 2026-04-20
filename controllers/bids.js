const Bid = require('../models/Bid');

// Get all bids by buyer email
exports.getBids = async (req, res) => {
  try {
    const bids = await Bid.find({ buyer_email: req.params.email });
    res.json(bids);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Place new bid
exports.createBid = async (req, res) => {
  try {
    const bid = new Bid(req.body);
    await bid.save();
    res.status(201).json(bid);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete single bid
exports.deleteBid = async (req, res) => {
  try {
    const bid = await Bid.findByIdAndDelete(req.params.id);
    if (!bid) return res.status(404).json({ message: 'Bid not found' });
    res.json({ message: 'Bid deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete ALL bids for a product (when sold)
exports.deleteBidsByProduct = async (req, res) => {
  try {
    await Bid.deleteMany({ product: req.params.id });
    res.json({ message: 'All bids for this product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update bid status (confirmed/pending)
exports.changeBidStatus = async (req, res) => {
  try {
    const bid = await Bid.findByIdAndUpdate(
      req.params.id,
      { status: req.params.status },
      { new: true }
    );
    if (!bid) return res.status(404).json({ message: 'Bid not found' });
    res.json(bid);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};