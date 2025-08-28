import React from 'react';
import { BASE_URL } from '../../api/apiService';

const ProductCard = ({ product }) => {
    if (!product || !product.images || product.images.length === 0) {
        return null;
    }

    return (
        <div className="group text-center">
            <div className="overflow-hidden rounded-lg bg-white p-4 shadow-sm transition-shadow duration-300 group-hover:shadow-md">
                <img 
                    src={`${BASE_URL}${product.images[0]}`} 
                    alt={product.name}
                    className="w-full h-64 object-contain transition-transform duration-300 group-hover:scale-105"
                />
            </div>
            <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                    {product.name}
                </h3>
            </div>
        </div>
    );
};
export default ProductCard;
