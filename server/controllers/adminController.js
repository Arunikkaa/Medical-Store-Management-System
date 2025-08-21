




// adminController.js

import Product from '../models/Product.js';

export const getStockDetails = async (req, res) => {
    try {
        const products = await Product.find({}, 'name price stock image expiryDate');
        res.json(products);
    } catch (error) {
        res.status(500).json({ msg: 'Server error fetching stock details.' });
    }
};

// --- FIX IS HERE: Updated function to handle new product creation ---
export const addProduct = async (req, res) => {
    try {
        // Include expiryDate in the destructuring
        const { name, price, stock, category, image, expiryDate } = req.body;

        const newProduct = new Product({
            name,
            price,
            stock,
            category,
            image,
            expiryDate // Make sure to add the expiryDate here
        });

        await newProduct.save();
        res.status(201).json({ msg: 'Product added successfully!', product: newProduct });
    } catch (error) {
        console.error('Error adding product:', error);
        res.status(500).json({ msg: 'An error occurred while adding the product.' });
    }
};

export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { stock, expiryDate, price } = req.body;

    console.log('Received PUT request to update product');
    console.log('Product ID from URL:', id);
    console.log('New stock value from request body:', stock);
    console.log('New price value from request body:', price);
    console.log('New expiryDate from request body:', expiryDate);

    if (stock === undefined && expiryDate === undefined && price === undefined) {
        console.log('No values provided for update.');
        return res.status(400).json({ msg: 'At least one value (stock, price, or expiryDate) is required.' });
    }

    try {
        const updateFields = {};
        if (stock !== undefined) {
            updateFields.stock = stock;
        }
        if (price !== undefined) {
            updateFields.price = price;
        }
        if (expiryDate !== undefined) {
            updateFields.expiryDate = expiryDate; 
        }

        console.log('Update fields:', updateFields);

        const product = await Product.findByIdAndUpdate(
            id,
            updateFields,
            { new: true, runValidators: true }
        );

        if (!product) {
            console.log('Product not found in database for ID:', id);
            return res.status(404).json({ msg: 'Product not found.' });
        }

        console.log('Successfully updated product:', product);
        res.json({ msg: 'Product updated successfully.', product });
    } catch (error) {
        console.error('Error during product update:', error);
        res.status(500).json({ msg: 'Server error updating product.' });
    }
};

export const deleteProduct = async (req, res) => {
    const { id } = req.params;

    try {
        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({ msg: 'Product not found.' });
        }

        res.json({ msg: 'Product deleted successfully.' });
    } catch (error) {
        res.status(500).json({ msg: 'Server error deleting product.' });
    }
};