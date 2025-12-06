import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../utils/api';

const AdminProductFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        description: '',
        price: 0,
        sku: '',
        category_id: '',
        brand_id: '', // Optional
        inventory: 10,
        images: [], // Array of URLs or Objects
        variants: [] // Array of {size, color, stock}
    });

    // Auxiliary state
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await api.get('/categories/');
                setCategories(res.data);
            } catch (err) {
                console.error("Failed to load categories");
            }
        };
        fetchCategories();

        if (isEdit) {
            const fetchProduct = async () => {
                try {
                    const res = await api.get(`/products/${id}`);
                    const p = res.data;
                    setFormData({
                        name: p.name,
                        slug: p.slug,
                        description: p.description,
                        price: p.price,
                        sku: p.sku,
                        category_id: p.category_id,
                        brand_id: p.brand_id || '',
                        inventory: p.inventory,
                        images: p.images || [],
                        variants: p.variants || []
                    });
                } catch (err) {
                    alert("Failed to load product");
                    navigate('/admin/products');
                }
            };
            fetchProduct();
        }
    }, [id, isEdit, navigate]);

    const handleChange = (e) => {
        const value = e.target.type === 'number' ? parseFloat(e.target.value) : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const uploadData = new FormData();
        uploadData.append('file', file);

        setUploading(true);
        try {
            const res = await api.post('/upload/', uploadData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            // Append new image URL to images array
            // Backend expects list of objects for create, but let's see schema
            // ProductCreate -> images: List[ProductImageCreate] -> image_url
            const newImage = { image_url: res.data.url, alt_text: formData.name, is_primary: formData.images.length === 0 };
            setFormData(prev => ({ ...prev, images: [...prev.images, newImage] }));
        } catch (err) {
            alert("Image upload failed");
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isEdit) {
                // Update
                await api.put(`/products/${id}`, formData);
                alert("Product updated!");
            } else {
                // Create
                await api.post('/products/', formData);
                alert("Product created!");
            }
            navigate('/admin/products');
        } catch (err) {
            console.error(err);
            alert("Failed to save product: " + (err.response?.data?.detail || err.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">{isEdit ? 'Edit Product' : 'New Product'}</h2>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-6">
                    {/* Basic Info */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Product Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Slug (Link)</label>
                            <input type="text" name="slug" value={formData.slug} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">SKU</label>
                            <input type="text" name="sku" value={formData.sku} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Price ($)</label>
                            <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Inventory (Qty)</label>
                            <input type="number" name="inventory" value={formData.inventory} onChange={handleChange} className="w-full border rounded px-3 py-2" required />
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Category</label>
                        <select name="category_id" value={formData.category_id} onChange={handleChange} className="w-full border rounded px-3 py-2" required>
                            <option value="">Select Category</option>
                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} className="w-full border rounded px-3 py-2 h-32" required></textarea>
                    </div>

                    {/* Images */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Images</label>
                        <div className="flex flex-wrap gap-4 mb-2">
                            {formData.images.map((img, idx) => (
                                <img key={idx} src={img.image_url} alt="Product" className="w-20 h-20 object-cover border rounded" />
                            ))}
                        </div>
                        <input type="file" onChange={handleImageUpload} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                        {uploading && <span className="text-sm text-blue-500">Uploading...</span>}
                    </div>

                    {/* Submit */}
                    <div className="flex justify-end gap-4 mt-6">
                        <button type="button" onClick={() => navigate('/admin/products')} className="px-6 py-2 border rounded hover:bg-gray-100">Cancel</button>
                        <button type="submit" disabled={loading} className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50">
                            {loading ? 'Saving...' : 'Save Product'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AdminProductFormPage;
