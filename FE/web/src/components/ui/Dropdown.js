import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const Dropdown = ({ title, items }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
            <div className="flex items-center hover:text-gray-500 transition-colors pb-2 border-b-2 border-transparent cursor-pointer">
                <span>{title}</span>
                <ChevronDown size={16} className={`ml-1 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>
            {isOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-48 animate-fade-in">
                    <div className="bg-white rounded-md shadow-lg z-20 py-1">
                        <ul className="text-gray-800">
                            {items.map(item => (
                                <li key={item.path}>
                                    <Link to={item.path} className="w-full text-left block px-4 py-2 text-sm hover:bg-gray-100 transition-colors">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};
export default Dropdown;