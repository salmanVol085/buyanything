import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productSlice';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

const HomePage = () => {
    const dispatch = useDispatch();
    const { items: products, loading } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProducts({ limit: 4 })); // Fetch 4 latest/featured products
    }, [dispatch]);

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-blue-600 text-white rounded-lg p-12 mb-10 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to BuyAnything</h1>
                <p className="text-xl mb-8">The best place to find everything you need at the best prices.</p>
                <Link to="/products" className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition">
                    Shop Now
                </Link>
            </section>

            {/* Featured Products */}
            <section>
                <div className="flex justify-between items-end mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Featured Products</h2>
                    <Link to="/products" className="text-blue-600 hover:underline">View All</Link>
                </div>

                {loading ? (
                    <div className="text-center py-10">Loading...</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
                {!loading && products.length === 0 && (
                    <div className="text-center py-10 text-gray-500">No products found.</div>
                )}
            </section>
        </div>
    );
};

export default HomePage;
