import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import apiService from '../api/apiService';
import Breadcrumb from '../components/ui/Breadcrumb';
import SectionTitle from '../components/ui/SectionTitle';
import ProductCard from '../components/ui/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { ZoomIn } from 'lucide-react';

const ProductDetailPage = () => {
    const { t } = useLanguage();
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [activeImage, setActiveImage] = useState('');
    const [selectedColor, setSelectedColor] = useState(null);

    useEffect(() => {
        const fetchProductData = async () => {
            try {
                const [productRes, allProductsRes] = await Promise.all([
                    apiService.getProductById(id),
                    apiService.getProducts()
                ]);
                const currentProduct = productRes.data;
                setProduct(currentProduct);
                setActiveImage(currentProduct.images[0]);
                setSelectedColor(currentProduct.colors[0]);
                const related = allProductsRes.data.filter(p => p._id !== currentProduct._id).slice(0, 3);
                setRelatedProducts(related);
            } catch (error) {
                console.error("Không thể tải chi tiết sản phẩm:", error);
            }
        };
        fetchProductData();
    }, [id]);

    if (!product) return <div className="h-screen flex items-center justify-center">Đang tải...</div>;

    const breadcrumbItems = [ { name: t.home, path: '/' }, { name: t.products, path: '/products' }, { name: product.name } ];

    return (
        <div className="bg-white py-20">
            <div className="container mx-auto px-6">
                <Breadcrumb items={breadcrumbItems} />
                <div className="grid md:grid-cols-2 gap-12 mt-8">
                    {/* ... */}
                    <button onClick={() => navigate('/contact')} className="w-full mt-8 bg-gray-800 text-white font-semibold py-3 rounded-md hover:bg-gray-700">
                        {t.contactForPrice}
                    </button>
                    {/* ... */}
                </div>
                <div className="mt-20 pt-10 border-t">
                    <SectionTitle>{t.relatedProducts}</SectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {relatedProducts.map(p => (
                            <Link key={p._id} to={`/products/${p._id}`}>
                                <ProductCard product={p} />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ProductDetailPage;