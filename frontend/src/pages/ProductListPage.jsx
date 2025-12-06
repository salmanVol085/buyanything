import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, fetchCategories } from '../store/productSlice';
import ProductCard from '../components/ProductCard';

const ProductListPage = () => {
    const dispatch = useDispatch();
    const { items: products, categories, loading } = useSelector((state) => state.products);

    // Filters
    const [search, setSearch] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [sortBy, setSortBy] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    useEffect(() => {
        const params = {};
        if (search) params.search = search;
        if (categoryId) params.category_id = categoryId;
        if (sortBy) params.sort_by = sortBy;
        if (minPrice) params.min_price = minPrice;
        if (maxPrice) params.max_price = maxPrice;

        dispatch(fetchProducts(params));
    }, [dispatch, search, categoryId, sortBy, minPrice, maxPrice]);

    return (
        <div className="flex flex-col md:flex-row gap-6">
            {/* Sidebar Filters */}
            <aside className="w-full md:w-1/4 bg-white p-4 rounded-lg shadow-sm h-fit">
                <h3 className="font-bold text-lg mb-4">Filters</h3>

                {/* Search */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Keyword..."
                        className="w-full border rounded px-2 py-1"
                    />
                </div>

                {/* Categories */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="w-full border rounded px-2 py-1"
                    >
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>

                {/* Price Range */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price Range</label>
                    <div className="flex space-x-2">
                        <input
                            type="number"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            placeholder="Min"
                            className="w-1/2 border rounded px-2 py-1"
                        />
                        <input
                            type="number"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            placeholder="Max"
                            className="w-1/2 border rounded px-2 py-1"
                        />
                    </div>
                </div>

                {/* Sort */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full border rounded px-2 py-1"
                    >
                        <option value="">Latest</option>
                        <option value="price_asc">Price: Low to High</option>
                        <option value="price_desc">Price: High to Low</option>
                    </select>
                </div>
            </aside>

            {/* Product Grid */}
            <div className="w-full md:w-3/4">
                {loading ? (
                    <div className="text-center py-10">Loading products...</div>
                ) : (
                    <>
                        {products.length === 0 ? (
                            <div className="text-center py-10 bg-white rounded-lg shadow-sm">
                                <p className="text-gray-500">No products found matching your criteria.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {products.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default ProductListPage;
