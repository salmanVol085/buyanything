import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const handleAddToCart = (e) => {
        e.preventDefault(); // Prevent navigation
        // Default quantity 1, no variant handling for simple card yet
        dispatch(addToCart({ product_id: product.id, quantity: 1 }));
    };

    return (
        <Link to={`/products/${product.id}`} className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
            {/* Image Placeholder - Real app would use product.images[0].image_url */}
            <div className="h-48 bg-gray-200 flex items-center justify-center">
                {product.images && product.images.length > 0 ? (
                    <img src={product.images[0].image_url} alt={product.name} className="h-full w-full object-cover" />
                ) : (
                    <span className="text-gray-500">No Image</span>
                )}
            </div>
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-1 truncate">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-2 truncate">{product.description}</p>
                <div className="flex justify-between items-center mt-3">
                    <span className="text-blue-600 font-bold">${product.price}</span>
                    <button
                        onClick={handleAddToCart}
                        className="bg-blue-600 text-white px-3 py-1 rounded-sm text-sm hover:bg-blue-700 transition"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
