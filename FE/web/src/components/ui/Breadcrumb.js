import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Breadcrumb = ({ items }) => {
    return (
        <nav className="bg-gray-50">
            <div className="container mx-auto px-4 py-3">
                <ol className="flex items-center text-sm text-gray-600">
                    {items.map((item, index) => (
                        <li key={index} className="flex items-center">
                            {index > 0 && <ChevronRight size={16} className="mx-2 text-gray-400" />}
                            {item.path ? (
                                <Link to={item.path} className="hover:text-indigo-600">{item.name}</Link>
                            ) : (
                                <span className="font-medium text-gray-800">{item.name}</span>
                            )}
                        </li>
                    ))}
                </ol>
            </div>
        </nav>
    );
}
export default Breadcrumb;