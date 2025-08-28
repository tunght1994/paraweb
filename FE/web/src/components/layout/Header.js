import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import Dropdown from '../ui/Dropdown';
import { useLanguage } from '../../context/LanguageContext';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { language, changeLanguage, t } = useLanguage();
    
    const navLinks = [
      { path: '/', label: t.home },
      { path: '/about', label: t.about },
      { path: '/products', label: t.products },
      { 
        label: t.designAndFurniture,
        children: [
            { path: '/design/quang', label: t.designQuang },
            { path: '/design/nha', label: t.designNha },
        ]
      },
      { path: '/blog', label: t.blog },
      { path: '/contact', label: t.contact },
    ];

    return (
        <header className="sticky top-0 w-full z-50 bg-white shadow-sm text-gray-800">
            <div className="container mx-auto flex justify-between items-center p-4 md:p-6">
                <Link to="/" className="text-3xl font-bold tracking-widest">NAMAN</Link>
                <nav className="hidden lg:flex">
                    <ul className="flex items-center space-x-8 text-sm uppercase tracking-wider">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                {link.children ? (
                                    <Dropdown title={link.label} items={link.children} />
                                ) : (
                                    <NavLink to={link.path} className={({ isActive }) => `flex items-center hover:text-gray-500 transition-colors pb-2 border-b-2 ${isActive ? 'border-gray-800' : 'border-transparent'}`}>
                                        {link.label}
                                    </NavLink>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="hidden lg:flex items-center space-x-6">
                    <button className="hover:text-gray-500"><Search size={20} /></button>
                    <div className="flex items-center space-x-2 text-sm font-medium border border-gray-300 rounded-full px-1 py-0.5">
                        <button onClick={() => changeLanguage('en')} className={`px-3 py-1 rounded-full transition-colors ${language === 'en' ? 'bg-gray-800 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>EN</button>
                        <button onClick={() => changeLanguage('vi')} className={`px-3 py-1 rounded-full transition-colors ${language === 'vi' ? 'bg-gray-800 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>VI</button>
                    </div>
                </div>
                <div className="lg:hidden">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X size={28} /> : <Menu size={28} />}</button>
                </div>
            </div>
        </header>
    );
};
export default Header;