import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const LoginPage = ({ setToken }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${API_URL}/auth/login`, { username, password });
            localStorage.setItem('adminToken', res.data.token);
            setToken(res.data.token);
        } catch (err) {
            setError('Tên đăng nhập hoặc mật khẩu không đúng.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="p-8 bg-white rounded-lg shadow-md w-full max-w-sm">
                <h2 className="text-2xl font-bold text-center mb-6">Đăng nhập Admin</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label>Tên đăng nhập</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full mt-1 p-2 border rounded" required />
                    </div>
                    <div>
                        <label>Mật khẩu</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full mt-1 p-2 border rounded" required />
                    </div>
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-md">Đăng nhập</button>
                </form>
            </div>
        </div>
    );
};
export default LoginPage;