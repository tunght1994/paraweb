import React from 'react';
import { LogOut } from 'lucide-react';

const Sidebar = ({ activePage, setActivePage, onLogout }) => {
    const navItems = [
        { id: 'products', label: 'Quản lý Sản phẩm' },
        { id: 'posts', label: 'Quản lý Blog' },
        { id: 'heroSlider', label: 'Quản lý Slider' },
        { id: 'recommended', label: 'Sản phẩm Đề xuất' },
        { id: 'about', label: 'Quản lý Giới thiệu' },
        { id: 'certifications', label: 'Quản lý Chứng chỉ' },
        { id: 'clients', label: 'Quản lý Khách hàng' },
        { id: 'contacts', label: 'Quản lý Liên hệ' },
    ];

    return (
        <div className="w-64 bg-gray-800 text-white flex flex-col">
            <div className="p-6 text-2xl font-bold border-b border-gray-700">NAMAN ADMIN</div>
            <nav className="flex-1 p-4 space-y-2">
                {navItems.map(item => (
                    <button 
                        key={item.id}
                        onClick={() => setActivePage(item.id)}
                        className={`w-full text-left px-4 py-2 rounded-md transition-colors ${activePage === item.id ? 'bg-gray-900' : 'hover:bg-gray-700'}`}
                    >
                        {item.label}
                    </button>
                ))}
            </nav>
            <div className="p-4 mt-auto border-t border-gray-700">
                <button 
                    onClick={onLogout}
                    className="w-full flex items-center px-4 py-2 rounded-md hover:bg-gray-700"
                >
                    <LogOut size={18} className="mr-3" />
                    <span>Đăng xuất</span>
                </button>
            </div>
        </div>
    );
};
export default Sidebar;