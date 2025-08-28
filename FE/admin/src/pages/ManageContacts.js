import React, { useState, useEffect } from 'react';
import api from '../api/apiService'; // SỬA LỖI: Import api thay vì axios

const ManageContacts = () => {
    const [messages, setMessages] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState(null);

    const fetchMessages = async () => {
        try {
            const res = await api.get('/messages'); // SỬA LỖI: Dùng api
            setMessages(res.data);
        } catch (error) {
            console.error("Lỗi khi tải tin nhắn:", error);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa tin nhắn này?')) {
            try {
                await api.delete(`/messages/${id}`); // SỬA LỖI: Dùng api
                fetchMessages();
                setSelectedMessage(null);
            } catch (error) {
                console.error("Lỗi khi xóa tin nhắn:", error);
            }
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Quản lý Tin nhắn Liên hệ</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 bg-white rounded-lg shadow-md p-4 h-screen overflow-y-auto">
                    <h3 className="text-lg font-semibold border-b pb-2 mb-2">Hộp thư đến ({messages.length})</h3>
                    <ul>
                        {messages.map(msg => (
                            <li 
                                key={msg._id} 
                                onClick={() => setSelectedMessage(msg)}
                                className={`p-3 rounded-md cursor-pointer ${selectedMessage?._id === msg._id ? 'bg-indigo-100' : 'hover:bg-gray-50'}`}
                            >
                                <p className="font-semibold text-gray-900">{msg.name}</p>
                                <p className="text-sm text-gray-500 truncate">{msg.message}</p>
                                <p className="text-xs text-right text-gray-400 mt-1">
                                    {new Date(msg.createdAt).toLocaleString()}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="md:col-span-2 bg-white rounded-lg shadow-md p-6">
                    {selectedMessage ? (
                        <div>
                            <div className="border-b pb-4 mb-4">
                                <h3 className="text-xl font-bold">{selectedMessage.name}</h3>
                                <p className="text-sm text-gray-600">Email: <a href={`mailto:${selectedMessage.email}`} className="text-indigo-600">{selectedMessage.email}</a></p>
                                <p className="text-sm text-gray-600">SĐT: {selectedMessage.phone}</p>
                                {selectedMessage.company && <p className="text-sm text-gray-600">Công ty: {selectedMessage.company}</p>}
                            </div>
                            <div className="prose max-w-none">
                                <p>{selectedMessage.message}</p>
                            </div>
                            <button 
                                onClick={() => handleDelete(selectedMessage._id)}
                                className="mt-6 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                            >
                                Xóa tin nhắn
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            <p>Chọn một tin nhắn để xem chi tiết</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
export default ManageContacts;