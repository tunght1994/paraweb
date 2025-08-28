import React, { useState, useEffect } from 'react';
import api from '../api/apiService'; // SỬA LỖI: Import api thay vì axios

const ManageCertifications = () => {
    const [items, setItems] = useState([]);
    const [name, setName] = useState('');
    const [image, setImage] = useState(null);

    const fetchData = async () => {
        const res = await api.get('/certifications'); // SỬA LỖI: Dùng api
        setItems(res.data);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', name);
        formData.append('image', image);
        await api.post('/certifications', formData); // SỬA LỖI: Dùng api
        fetchData();
        setName('');
        setImage(null);
        e.target.reset();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa?')) {
            await api.delete(`/certifications/${id}`); // SỬA LỖI: Dùng api
            fetchData();
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Quản lý Chứng chỉ</h2>
            <form onSubmit={handleAdd} className="p-6 bg-white rounded-lg shadow-md space-y-4 mb-8">
                <h3 className="text-xl font-semibold">Thêm Chứng chỉ mới</h3>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Tên</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Logo</label>
                    <input type="file" onChange={(e) => setImage(e.target.files[0])} className="mt-1 block w-full" required />
                </div>
                <div className="flex justify-end">
                    <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Thêm</button>
                </div>
            </form>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {items.map(item => (
                    <div key={item._id} className="bg-white p-4 rounded-lg shadow-md text-center relative">
                        <img src={`http://localhost:5000${item.imageUrl}`} alt={item.name} className="h-16 w-auto object-contain mx-auto" />
                        <p className="text-sm mt-2 text-gray-600">{item.name}</p>
                        <button onClick={() => handleDelete(item._id)} className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">&times;</button>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default ManageCertifications;