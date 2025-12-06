import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

const AdminLayout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-white flex-shrink-0">
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-yellow-500">BuyAnything</h1>
                    <p className="text-gray-400 text-sm">Admin Panel</p>
                </div>
                <nav className="mt-6">
                    <Link to="/admin" className="block px-6 py-3 hover:bg-gray-800 transition">Dashboard</Link>
                    <Link to="/admin/products" className="block px-6 py-3 hover:bg-gray-800 transition">Products</Link>
                    <Link to="/admin/orders" className="block px-6 py-3 hover:bg-gray-800 transition">Orders</Link>
                    <Link to="/admin/users" className="block px-6 py-3 hover:bg-gray-800 transition">Users</Link>
                    <button onClick={handleLogout} className="block w-full text-left px-6 py-3 hover:bg-gray-800 transition text-red-400 mt-10">
                        Logout
                    </button>
                    <Link to="/" className="block px-6 py-3 hover:bg-gray-800 transition text-sm text-gray-400 mt-2">Back to Shop</Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-8 overflow-y-auto">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
