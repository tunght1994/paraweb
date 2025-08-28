import React, { useState, useEffect } from 'react';
import api from '../api/apiService';
import Modal from '../components/Modal';

const SliderForm = ({ onSave, onCancel }) => {
    const [text, setText] = useState('');
    const [author, setAuthor] = useState('');
    const [image, setImage] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('text', text);
        formData.append('author', author);
        formData.append('image', image);
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Câu trích dẫn</label>
                <textarea value={text} onChange={(e) => setText(e.target.value)} rows="3" className="mt-1 block w-full border border-gray-300 rounded-md" required></textarea>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Tác giả</label>
                <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md" required />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Hình ảnh nền</label>
                <input type="file" onChange={(e) => setImage(e.target.files[0])} className="mt-1 block w-full" required />
            </div>
            <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 rounded-md">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Thêm Slide</button>
            </div>
        </form>
    );
};

const ManageHeroSlider = () => {
    const [slides, setSlides] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const fetchSlides = async () => {
        const res = await api.get('/hero-slides');
        setSlides(res.data);
    };

    useEffect(() => {
        fetchSlides();
    }, []);

    const handleSave = async (formData) => {
        await api.post('/hero-slides', formData);
        fetchSlides();
        setIsModalOpen(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa slide này?')) {
            await api.delete(`/hero-slides/${id}`);
            fetchSlides();
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Quản lý Slider Trang chủ</h2>
                <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Thêm mới</button>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Thêm Slide mới">
                <SliderForm onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
            </Modal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {slides.map(slide => (
                    <div key={slide._id} className="bg-white rounded-lg shadow-md overflow-hidden relative">
                        <img src={`http://localhost:5000${slide.imageUrl}`} alt={slide.author} className="w-full h-40 object-cover" />
                        <div className="p-4">
                            <p className="text-sm italic text-gray-600">"{slide.text}"</p>
                            <p className="text-right text-sm font-medium mt-2">- {slide.author}</p>
                        </div>
                        <button onClick={() => handleDelete(slide._id)} className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center">&times;</button>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default ManageHeroSlider;