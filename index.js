const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const productRoutes = require('./routes/products');
const bidRoutes = require('./routes/bids');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/products', productRoutes);
app.use('/bids', bidRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});