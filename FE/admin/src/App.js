import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import ManageProducts from './pages/ManageProducts';
import ManagePosts from './pages/ManagePosts';
import ManageHeroSlider from './pages/ManageHeroSlider';
import ManageRecommended from './pages/ManageRecommended';
import ManageAbout from './pages/ManageAbout';
import ManageContacts from './pages/ManageContacts';
import ManageCertifications from './pages/ManageCertifications';
import ManageClients from './pages/ManageClients';

export default function App() {
    const [token, setToken] = useState(localStorage.getItem('adminToken'));
    const [activePage, setActivePage] = useState('products');

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        setToken(null);
    };

    if (!token) {
        return <LoginPage setToken={setToken} />;
    }

    const renderPage = () => {
        switch (activePage) {
            case 'products': return <ManageProducts />;
            case 'posts': return <ManagePosts />;
            case 'heroSlider': return <ManageHeroSlider />;
            case 'recommended': return <ManageRecommended />;
            case 'about': return <ManageAbout />;
            case 'certifications': return <ManageCertifications />;
            case 'clients': return <ManageClients />;
            case 'contacts': return <ManageContacts />;
            default: return <ManageProducts />;
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar activePage={activePage} setActivePage={setActivePage} onLogout={handleLogout} />
            <div className="flex-1 p-10 overflow-x-hidden">
                {renderPage()}
            </div>
        </div>
    );
}