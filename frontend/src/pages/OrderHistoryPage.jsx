import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { Link } from 'react-router-dom';

const OrderHistoryPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get('/orders/');
                setOrders(response.data);
            } catch (err) {
                setError("Failed to load orders");
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return <div className="text-center py-20">Loading Orders...</div>;
    if (error) return <div className="text-center py-20 text-red-500">{error}</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Order History</h1>

            {orders.length === 0 ? (
                <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                    <p className="text-gray-500 mb-4">You have no orders yet.</p>
                    <Link to="/products" className="text-blue-600 hover:underline">Start Shopping</Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order.id} className="bg-white border rounded-lg shadow-sm p-4 hover:shadow-md transition">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="font-bold text-lg">Order #{order.id}</h3>
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold 
                                    ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                                        order.status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                                            'bg-yellow-100 text-yellow-800'}`}>
                                    {order.status}
                                </span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600 mb-2">
                                <span>Date: {new Date(order.created_at).toLocaleDateString()}</span>
                                <span>Total: ${order.total_amount}</span>
                            </div>
                            {/* <div className="text-sm">
                                <p>{order.items.length} items</p>
                            </div> */}
                            {/* Detailed view link could go here */}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistoryPage;
