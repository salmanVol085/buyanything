import React, { useEffect } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, fetchUserProfile } from '../store/authSlice';
import { fetchCart } from '../store/cartSlice';

const MainLayout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const { items } = useSelector((state) => state.cart);

    const cartCount = items?.length || 0;

    useEffect(() => {
        if (isAuthenticated && !user) {
            dispatch(fetchUserProfile());
            dispatch(fetchCart());
        }
    }, [isAuthenticated, user, dispatch]);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <div className="flex flex-col min-h-screen">
            {/* Navbar */}
            <nav className="bg-gray-800 text-white shadow-md">
                <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="text-xl font-bold text-yellow-400 hover:text-yellow-300">
                        BuyAnything
                    </Link>

                    {/* Search Bar (Placeholder for now) */}
                    <div className="flex-grow mx-10 hidden md:block">
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="w-full px-4 py-2 rounded-md text-gray-800 focus:outline-none"
                        />
                    </div>

                    {/* Links */}
                    <div className="flex items-center space-x-6">
                        <Link to="/" className="hover:text-gray-300">Home</Link>
                        <Link to="/products" className="hover:text-gray-300">Shop</Link>

                        <Link to="/cart" className="relative hover:text-gray-300">
                            Cart
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-3 bg-red-500 text-xs rounded-full px-1.5 py-0.5">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {isAuthenticated ? (
                            <div className="relative group">
                                <button className="flex items-center space-x-1 hover:text-gray-300 focus:outline-none">
                                    <span>{user?.full_name || 'Account'}</span>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </button>
                                {/* Dropdown */}
                                <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-lg py-2 hidden group-hover:block z-50">
                                    {user?.is_superuser && (
                                        <Link to="/admin" className="block px-4 py-2 hover:bg-gray-100">Admin Panel</Link>
                                    )}
                                    <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
                                    <Link to="/orders" className="block px-4 py-2 hover:bg-gray-100">Orders</Link>
                                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600">Logout</button>
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="hover:text-gray-300">Login</Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-grow container mx-auto px-4 py-8">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-6 mt-8">
                <div className="container mx-auto text-center">
                    <p>&copy; {new Date().getFullYear()} BuyAnything. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
