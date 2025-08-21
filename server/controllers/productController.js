
import Product from '../models/Product.js';

export const getProductsByCategory = async (req, res) => {
  try {
    const category = decodeURIComponent(req.params.category); // Decode %20
    const products = await Product.find({ category });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};
