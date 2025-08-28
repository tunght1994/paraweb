import React, { useState, useEffect } from 'react';
import api from '../api/apiService';

const ManageRecommended = () => {
    const [recommended, setRecommended] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState('');

    const fetchRecommended = async () => {
        const res = await api.get('/recommended-products');
        setRecommended(res.data);
    };
    
    const fetchAllProducts = async () => {
        const res = await api.get('/products');
        setAllProducts(res.data);
    };

    useEffect(() => {
        fetchRecommended();
        fetchAllProducts();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!selectedProduct) {
            alert('Vui lòng chọn một sản phẩm');
            return;
        }
        if (recommended.length >= 4) {
            alert('Chỉ có thể có tối đa 4 sản phẩm đề xuất.');
            return;
        }
        const productToAdd = allProducts.find(p => p._id === selectedProduct);
        await api.post('/recommended-products', {
            name: productToAdd.name,
            imageUrl: productToAdd.images[0],
            productId: productToAdd._id
        });
        fetchRecommended();
        setSelectedProduct('');
    };

    const handleRemove = async (id) => {
        if (window.confirm('Xóa sản phẩm này khỏi danh sách đề xuất?')) {
            await api.delete(`/recommended-products/${id}`);
            fetchRecommended();
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Quản lý Sản phẩm Đề xuất (Tối đa 4)</h2>
            
            <form onSubmit={handleAdd} className="p-6 bg-white rounded-lg shadow-md space-y-4 mb-8">
                <h3 className="text-xl font-semibold">Thêm sản phẩm vào danh sách</h3>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Chọn sản phẩm</label>
                    <select value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)} className="mt-1 block w-full p-2 border border-gray-300 rounded-md">
                        <option value="">-- Chọn một sản phẩm --</option>
                        {allProducts.map(p => (
                            <option key={p._id} value={p._id}>{p.name}</option>
                        ))}
                    </select>
                </div>
                <div className="flex justify-end">
                    <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Thêm</button>
                </div>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {recommended.map(item => (
                    <div key={item._id} className="bg-white rounded-lg shadow-md overflow-hidden relative">
                        <img src={`http://localhost:5000${item.imageUrl}`} alt={item.name} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <p className="font-semibold">{item.name}</p>
                        </div>
                        <button onClick={() => handleRemove(item._id)} className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center">&times;</button>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default ManageRecommended;