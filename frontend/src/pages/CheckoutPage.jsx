import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { clearCart, fetchCart } from '../store/cartSlice';

const CheckoutPage = () => {
    const { items } = useSelector((state) => state.cart);
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    // Simple address form state (Mocking address linkage for now)
    const [address, setAddress] = useState({
        street: '123 Fake St',
        city: 'Springfield',
        zip: '12345'
    });

    const cartTotal = items.reduce((total, item) => total + (item.product.price * item.quantity), 0);

    const handleCheckout = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // 1. Create Order
            const orderRes = await api.post('/orders/', {
                payment_method: 'Credit Card',
                shipping_address_id: 1 // Mock ID
            });
            const orderId = orderRes.data.id;

            // 2. Process Payment (Mock)
            await api.post('/payment/process', {
                order_id: orderId,
                token: 'tok_visa' // Mock token
            });

            // 3. Clear Cart (Frontend)
            dispatch(clearCart());
            // Also refresh cart from backend to be sure
            dispatch(fetchCart());

            alert('Order Placed Successfully!');
            navigate('/orders');

        } catch (err) {
            console.error(err);
            alert('Checkout Failed: ' + (err.response?.data?.detail || err.message));
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) return <div className="text-center py-20">Cart is empty.</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>
            <div className="flex flex-col md:flex-row gap-8">
                {/* Shipping & Payment Form */}
                <div className="w-full md:w-2/3 bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                    <form onSubmit={handleCheckout}>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">Street</label>
                            <input
                                type="text"
                                value={address.street}
                                onChange={(e) => setAddress({ ...address, street: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                                required
                            />
                        </div>
                        <div className="flex gap-4 mb-6">
                            <div className="w-1/2">
                                <label className="block text-gray-700 mb-2">City</label>
                                <input
                                    type="text"
                                    value={address.city}
                                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                    required
                                />
                            </div>
                            <div className="w-1/2">
                                <label className="block text-gray-700 mb-2">Zip Code</label>
                                <input
                                    type="text"
                                    value={address.zip}
                                    onChange={(e) => setAddress({ ...address, zip: e.target.value })}
                                    className="w-full border rounded px-3 py-2"
                                    required
                                />
                            </div>
                        </div>

                        <h2 className="text-xl font-bold mb-4">Payment Details</h2>
                        <div className="bg-gray-100 p-4 rounded mb-6 text-sm text-gray-600">
                            Mock Payment Gateway - No real card needed.
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-600 text-white py-3 rounded-md font-semibold hover:bg-green-700 transition disabled:opacity-50"
                        >
                            {loading ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
                        </button>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="w-full md:w-1/3 bg-gray-50 p-6 rounded-lg h-fit">
                    <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                    {items.map(item => (
                        <div key={item.id} className="flex justify-between text-sm mb-2">
                            <span className="truncate w-2/3">{item.product.name} (x{item.quantity})</span>
                            <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                    <hr className="my-4" />
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
