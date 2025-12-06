import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductBySlug } from '../store/productSlice'; // Assuming by ID for now based on previous discussion
import { addToCart } from '../store/cartSlice';
import api from '../utils/api'; // Direct API call for detail if needed or use slice

const ProductDetailPage = () => {
    const { id } = useParams(); // Using ID for route /products/:id
    const dispatch = useDispatch();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Selection state
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                setLoading(true);
                const response = await api.get(`/products/${id}`);
                setProduct(response.data);
                // Default select first variant if exists
                if (response.data.variants && response.data.variants.length > 0) {
                    setSelectedVariant(response.data.variants[0]);
                }
            } catch (err) {
                setError(err.response?.data?.detail || "Failed to load product");
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [id]);

    const handleAddToCart = () => {
        if (!product) return;

        const item = {
            product_id: product.id,
            variant_id: selectedVariant ? selectedVariant.id : null,
            quantity: quantity
        };
        dispatch(addToCart(item));
        alert("Added to cart!");
    };

    if (loading) return <div className="text-center py-20">Loading...</div>;
    if (error) return <div className="text-center py-20 text-red-500">{error}</div>;
    if (!product) return <div className="text-center py-20">Product not found.</div>;

    return (
        <div className="bg-white rounded-lg shadow-md p-6 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Images */}
                <div className="w-full md:w-1/2">
                    <div className="rounded-lg overflow-hidden bg-gray-100 mb-4 h-96 flex justify-center items-center">
                        {product.images && product.images.length > 0 ? (
                            <img src={product.images[0].image_url} alt={product.name} className="h-full w-full object-contain" />
                        ) : (
                            <span className="text-gray-400 text-6xl">No Image</span>
                        )}
                    </div>
                </div>

                {/* Info */}
                <div className="w-full md:w-1/2">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
                    <p className="text-gray-500 mb-4 text-sm">SKU: {product.sku || 'N/A'}</p>

                    <div className="text-2xl font-bold text-blue-600 mb-6">
                        ${product.price}
                    </div>

                    <p className="text-gray-600 mb-6 leading-relaxed" dangerouslySetInnerHTML={{ __html: product.description }}></p>

                    {/* Variants */}
                    {product.variants && product.variants.length > 0 && (
                        <div className="mb-6">
                            <label className="block font-semibold mb-2">Options:</label>
                            <div className="flex flex-wrap gap-2">
                                {product.variants.map(variant => (
                                    <button
                                        key={variant.id}
                                        onClick={() => setSelectedVariant(variant)}
                                        className={`px-4 py-2 border rounded-md ${selectedVariant?.id === variant.id ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-300 hover:border-gray-400'}`}
                                    >
                                        {variant.size && <span>{variant.size} </span>}
                                        {variant.color && <span>{variant.color}</span>}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Quantity & Add to Cart */}
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="flex items-center border rounded-md">
                            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-1 hover:bg-gray-100">-</button>
                            <span className="px-3 py-1 font-medium">{quantity}</span>
                            <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-1 hover:bg-gray-100">+</button>
                        </div>
                        <button
                            onClick={handleAddToCart}
                            className="flex-grow bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition"
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
