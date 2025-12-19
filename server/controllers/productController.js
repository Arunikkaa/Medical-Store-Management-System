
// import Product from '../models/Product.js';

// export const getProductsByCategory = async (req, res) => {
//   try {
//     const category = decodeURIComponent(req.params.category); // Decode %20
//     const products = await Product.find({ category });
//     res.status(200).json(products);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch products' });
//   }
// };


// import Product from '../models/Product.js';

// export const getProductsByCategory = async (req, res) => {
//     try {
//         const category = decodeURIComponent(req.params.category); // Decode %20
//         const products = await Product.find({ category });
//         res.status(200).json(products);
//     } catch (err) {
//         res.status(500).json({ error: 'Failed to fetch products' });
//     }
// };

// // Add the new searchProducts function
// export const searchProducts = async (req, res) => {
//     const { q } = req.query; // Get the search query from the URL parameter

//     if (!q) {
//         return res.status(400).json({ msg: 'Search query is required' });
//     }

//     try {
//         const regex = new RegExp(q, 'i'); // 'i' for case-insensitive search
        
//         // Find products where the name OR category matches the search query
//         const products = await Product.find({
//             $or: [
//                 { name: { $regex: regex } },
//                 { category: { $regex: regex } }
//             ]
//         });

//         res.json(products);
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).send('Server error');
//     }
// };





// productController.js
import Product from '../models/Product.js';

export const getProductsByCategory = async (req, res) => {
    try {
        const category = decodeURIComponent(req.params.category);
        const products = await Product.find({ category });
        res.status(200).json(products);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};

export const searchProducts = async (req, res) => {
    const { q } = req.query;

    if (!q) {
        // Return a response, but don't stop the flow. You could also return an empty array.
        // For this use case, letting the front-end handle the empty query is fine.
        return res.json([]);
    }

    try {
        // Create a case-insensitive regex that matches the start of the string
        const regex = new RegExp(`^${q}`, 'i');

        // Find products where the name OR category starts with the search query
        const products = await Product.find({
            $or: [
                { name: { $regex: regex } },
                { category: { $regex: regex } }
            ]
        });

        res.json(products);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};