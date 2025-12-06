import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
    const { user } = useSelector((state) => state.auth);

    if (!user) return <div className="text-center py-20">Please login to view profile.</div>;

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">My Profile</h1>

            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600">
                        {user.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">{user.full_name}</h2>
                        <p className="text-gray-600">{user.email}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-md">
                        <h3 className="font-semibold mb-2">Account Status</h3>
                        <p className={`text-sm ${user.is_active ? 'text-green-600' : 'text-red-600'}`}>
                            {user.is_active ? 'Active' : 'Inactive'}
                        </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-md">
                        <h3 className="font-semibold mb-2">Role</h3>
                        <p className="text-gray-700 text-sm">
                            {user.is_superuser ? 'Administrator' : 'Customer'}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link to="/orders" className="block bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition text-center">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Order History</h3>
                    <p className="text-gray-500 text-sm">View past purchases and track orders</p>
                </Link>
                <Link to="/addresses" className="block bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition text-center">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Saved Addresses</h3>
                    <p className="text-gray-500 text-sm">Manage shipping and billing addresses</p>
                </Link>
            </div>
        </div>
    );
};

export default ProfilePage;
