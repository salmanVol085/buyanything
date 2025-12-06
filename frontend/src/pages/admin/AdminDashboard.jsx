import React, { useEffect, useState } from 'react';
import api from '../utils/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        products: 0,
        orders: 0,
        users: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Mock stats or separate calls since we don't have a stats endpoint yet
                // Real implementation would likely be GET /api/v1/admin/stats
                // For now, let's just count lists
                const [productsRes, ordersRes, usersRes] = await Promise.all([
                    api.get('/products/?limit=1000'), // Quick hack fetch all
                    api.get('/orders/all/list?limit=1000'),
                    api.get('/users/'),
                ]);

                setStats({
                    products: productsRes.data.length,
                    orders: ordersRes.data.length,
                    users: usersRes.data.length,
                });
            } catch (err) {
                console.error("Failed to load stats", err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div>Loading Stats...</div>;

    return (
        <div>
            <h2 className="text-3xl font-bold mb-8">Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
                    <h3 className="text-gray-500 text-sm font-semibold mb-2">Total Products</h3>
                    <p className="text-3xl font-bold text-gray-800">{stats.products}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
                    <h3 className="text-gray-500 text-sm font-semibold mb-2">Total Orders</h3>
                    <p className="text-3xl font-bold text-gray-800">{stats.orders}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-500">
                    <h3 className="text-gray-500 text-sm font-semibold mb-2">Total Users</h3>
                    <p className="text-3xl font-bold text-gray-800">{stats.users}</p>
                </div>
            </div>
            {/* Recent activity could go here */}
        </div>
    );
};

export default AdminDashboard;
