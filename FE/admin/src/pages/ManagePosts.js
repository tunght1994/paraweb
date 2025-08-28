import React, { useState, useEffect } from 'react';
import api from '../api/apiService';
import Modal from '../components/Modal';

const PostForm = ({ post, onSave, onCancel }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState(null);

    useEffect(() => {
        if (post) {
            setTitle(post.title);
            setContent(post.content);
        } else {
            setTitle('');
            setContent('');
        }
        setImage(null);
    }, [post]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('title', title);
        formData.append('content', content);
        if (image) formData.append('image', image);
        onSave(formData, post ? post._id : null);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Tiêu đề</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Nội dung</label>
                <textarea value={content} onChange={(e) => setContent(e.target.value)} rows="5" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required></textarea>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Hình ảnh</label>
                <input type="file" onChange={(e) => setImage(e.target.files[0])} className="mt-1 block w-full" />
            </div>
            <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 rounded-md">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Lưu</button>
            </div>
        </form>
    );
};

const ManagePosts = () => {
    const [posts, setPosts] = useState([]);
    const [editingPost, setEditingPost] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const fetchPosts = async () => {
        try {
            const res = await api.get('/posts');
            setPosts(res.data);
        } catch (error) {
            console.error("Lỗi khi tải bài viết:", error);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleSave = async (formData, id) => {
        try {
            if (id) {
                await api.put(`/posts/${id}`, formData);
            } else {
                await api.post('/posts', formData);
            }
            fetchPosts();
            setIsModalOpen(false);
        } catch (error) {
            console.error("Lỗi khi lưu bài viết:", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
            try {
                await api.delete(`/posts/${id}`);
                fetchPosts();
            } catch (error) {
                console.error("Lỗi khi xóa bài viết:", error);
            }
        }
    };
    
    const handleAddNew = () => {
        setEditingPost(null);
        setIsModalOpen(true);
    };

    const handleEdit = (post) => {
        setEditingPost(post);
        setIsModalOpen(true);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Quản lý Blog</h2>
                <button onClick={handleAddNew} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Thêm mới</button>
            </div>

            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                title={editingPost ? 'Chỉnh sửa Bài viết' : 'Thêm Bài viết mới'}
            >
                <PostForm 
                    post={editingPost} 
                    onSave={handleSave} 
                    onCancel={() => setIsModalOpen(false)} 
                />
            </Modal>

            <div className="bg-white shadow-md rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hình ảnh</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tiêu đề</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hành động</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {posts.map(post => (
                            <tr key={post._id}>
                                <td className="px-6 py-4"><img src={`http://localhost:5000${post.imageUrl}`} alt={post.title} className="w-16 h-16 object-cover rounded-md" /></td>
                                <td className="px-6 py-4 text-sm font-medium text-gray-900">{post.title}</td>
                                <td className="px-6 py-4 text-sm font-medium space-x-3">
                                    <button onClick={() => handleEdit(post)} className="text-indigo-600 hover:text-indigo-900">Edit</button>
                                    <button onClick={() => handleDelete(post._id)} className="text-red-600 hover:text-red-900">Xóa</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default ManagePosts;