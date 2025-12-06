import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, removeFromCart } from '../store/cartSlice'; // Assuming updateQuantity/remove implemented or will be
// If update quantity not in slice, I will rely on remove and add or update slice later.
// For now, let's just implement remove.
import { Link } from 'react-router-dom';

const CartPage = () => {
    const dispatch = useDispatch();
    const { items, loading } = useSelector((state) => state.cart);
    const { isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated) {
            dispatch(fetchCart());
        }
    }, [dispatch, isAuthenticated]);

    const handleRemove = (itemId) => {
        dispatch(removeFromCart(itemId));
    };

    const cartTotal = items.reduce((total, item) => total + (item.product.price * item.quantity), 0);

    if (!isAuthenticated) return (
        <div className="text-center py-20">
            <h2 className="text-2xl font-bold mb-4">Please Login to View Cart</h2>
            <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
        </div>
    );

    if (loading) return <div className="text-center py-20">Loading Cart...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            {items.length === 0 ? (
                <div className="text-center py-10 bg-white rounded-lg shadow-sm">
                    <p className="text-gray-500 mb-4">Your cart is empty.</p>
                    <Link to="/products" className="text-blue-600 font-semibold hover:underline">Continue Shopping</Link>
                </div>
            ) : (
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Cart Items */}
                    <div className="w-full md:w-2/3">
                        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                            {items.map((item) => (
                                <div key={item.id} className="p-4 border-b last:border-b-0 flex items-center md:items-start md:flex-row flex-col gap-4">
                                    <div className="w-24 h-24 bg-gray-100 flex-shrink-0 flex items-center justify-center rounded-md overflow-hidden">
                                        {item.product.images && item.product.images.length > 0 ? (
                                            <img src={item.product.images[0].image_url} alt={item.product.name} className="h-full w-full object-contain" />
                                        ) : (
                                            <span className="text-gray-400 text-xs">No Img</span>
                                        )}
                                    </div>
                                    <div className="flex-grow">
                                        <Link to={`/products/${item.product.id}`} className="font-semibold text-lg hover:text-blue-600">{item.product.name}</Link>
                                        <div className="text-gray-500 text-sm mb-2">
                                            {item.variant && (
                                                <span className="mr-2">
                                                    {item.variant.size && `Size: ${item.variant.size}`}
                                                    {item.variant.color && `, Color: ${item.variant.color}`}
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex justify-between items-center sm:hidden">
                                            <span className="font-bold text-gray-800">${item.product.price}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <span className="font-bold text-lg hidden sm:block">${item.product.price}</span>
                                        <div className="flex items-center text-sm text-gray-600">
                                            Qty: {item.quantity}
                                        </div>
                                        <button
                                            onClick={() => handleRemove(item.id)}
                                            className="text-red-500 hover:text-red-700 text-sm cursor-pointer"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="w-full md:w-1/3">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                            <div className="flex justify-between mb-2 text-gray-600">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between mb-2 text-gray-600">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <hr className="my-4" />
                            <div className="flex justify-between mb-6 text-xl font-bold">
                                <span>Total</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <button
                                onClick={() => window.location.href = '/checkout'} // Simple navigation or use useNavigate
                                className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
