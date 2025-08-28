import React from 'react';
import SectionTitle from '../components/ui/SectionTitle';
import CircularSlider from '../components/ui/CircularSlider';
import { useLanguage } from '../context/LanguageContext';
import { BASE_URL } from '../api/apiService';

const ProductsSection = ({ products, onNavigate }) => {
    const { t } = useLanguage();

    const renderProductItem = (product) => (
        <div key={product._id} className="w-1/3 px-3">
            <div 
                className="bg-white rounded-lg overflow-hidden shadow-lg cursor-pointer group"
                onClick={() => onNavigate(`/products/${product._id}`)}
            >
                <img src={`${BASE_URL}${product.images[0]}`} alt={product.name} className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
        </div>
    );

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-1/4 bg-gray-100" style={{ backgroundImage: `url("data:image/svg+xml,...")` }}></div>
            <div className="container mx-auto relative z-10">
                <SectionTitle>{t.productsTitle}</SectionTitle>
                <CircularSlider 
                    items={products}
                    renderItem={renderProductItem}
                    itemsPerPage={3}
                    navStyle="outside"
                />
            </div>
        </section>
    );
};
export default ProductsSection;
