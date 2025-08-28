import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import CircularSlider from '../components/ui/CircularSlider';
import { useLanguage } from '../context/LanguageContext';
import { BASE_URL } from '../api/apiService';

const RecommendedProductsSection = ({ products, onNavigate }) => {
    const { t } = useLanguage();

    const renderRecommendedItem = (product) => (
        <div 
            key={product._id} 
            className="w-1/2 px-4 group relative cursor-pointer" 
            onClick={() => onNavigate(`/products/${product.productId}`)}
        >
            <img src={`${BASE_URL}${product.imageUrl}`} alt={product.name} className="w-full h-auto object-cover rounded-md shadow-2xl" />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md">
                <h3 className="text-white text-2xl font-semibold">{product.name}</h3>
            </div>
        </div>
    );

    return (
        <section className="bg-white flex" style={{ minHeight: '700px' }}>
            <div className="w-1/3 bg-gray-200 flex flex-col justify-center items-center p-12" style={{
                backgroundImage: `url("data:image/svg+xml,...")`,
                backgroundColor: '#8a8a8a'
            }}>
                <SectionTitle light={true}>{t.recommendedProductsTitle}</SectionTitle>
                {/* Nút bấm giờ nằm trong CircularSlider */}
            </div>
            <div className="w-2/3 flex items-center p-12 overflow-hidden">
                <CircularSlider 
                    items={products}
                    renderItem={renderRecommendedItem}
                    itemsPerPage={2}
                    navStyle="simple"
                />
            </div>
        </section>
    );
};
export default RecommendedProductsSection;
