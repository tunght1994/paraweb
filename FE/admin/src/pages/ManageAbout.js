import React, { useState, useEffect } from 'react';
import api from '../api/apiService';

const ManageAbout = () => {
    const [content, setContent] = useState({
        storyTitle: '', storyP1: '', storyP2: '',
        visionMissionTitle: '', visionMissionP1: '', imageUrl: ''
    });
    const [image, setImage] = useState(null);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const res = await api.get('/about');
                if (res.data) {
                    setContent(res.data);
                }
            } catch (error) {
                console.error("Lỗi khi tải nội dung:", error);
            }
        };
        fetchContent();
    }, []);

    const handleChange = (e) => {
        setContent({ ...content, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.keys(content).forEach(key => {
            if (key !== '_id' && key !== '__v' && key !== 'imageUrl') {
                 formData.append(key, content[key]);
            }
        });
        
        if (image) {
            formData.append('image', image);
        }

        try {
            await api.put('/about', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            alert('Cập nhật thành công!');
        } catch (error) {
            console.error("Lỗi khi cập nhật:", error);
            alert('Cập nhật thất bại.');
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Quản lý Nội dung Trang Giới thiệu</h2>
            <form onSubmit={handleSubmit} className="p-6 bg-white rounded-lg shadow-md space-y-4">
                <h3 className="text-xl font-semibold border-b pb-2">Phần Câu chuyện</h3>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Tiêu đề</label>
                    <input type="text" name="storyTitle" value={content.storyTitle} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Đoạn 1</label>
                    <textarea name="storyP1" value={content.storyP1} onChange={handleChange} rows="4" className="mt-1 block w-full border border-gray-300 rounded-md p-2"></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Đoạn 2</label>
                    <textarea name="storyP2" value={content.storyP2} onChange={handleChange} rows="4" className="mt-1 block w-full border border-gray-300 rounded-md p-2"></textarea>
                </div>

                <h3 className="text-xl font-semibold border-b pb-2 pt-4">Phần Tầm nhìn & Sứ mệnh</h3>
                 <div>
                    <label className="block text-sm font-medium text-gray-700">Tiêu đề</label>
                    <input type="text" name="visionMissionTitle" value={content.visionMissionTitle} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Nội dung</label>
                    <textarea name="visionMissionP1" value={content.visionMissionP1} onChange={handleChange} rows="4" className="mt-1 block w-full border border-gray-300 rounded-md p-2"></textarea>
                </div>

                <h3 className="text-xl font-semibold border-b pb-2 pt-4">Hình ảnh</h3>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Tải ảnh mới (sẽ thay thế ảnh cũ)</label>
                    <input type="file" onChange={(e) => setImage(e.target.files[0])} className="mt-1 block w-full" />
                    {content.imageUrl && <img src={`http://localhost:5000${content.imageUrl}`} alt="Current" className="mt-4 w-48 h-auto rounded-md shadow-sm" />}
                </div>

                <div className="flex justify-end pt-4">
                    <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Lưu thay đổi</button>
                </div>
            </form>
        </div>
    );
};
export default ManageAbout;