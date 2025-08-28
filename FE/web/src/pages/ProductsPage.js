import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiService from '../api/apiService';
import PageHeader from '../components/ui/PageHeader';
import Breadcrumb from '../components/ui/Breadcrumb';
import ProductCard from '../components/ui/ProductCard';
import { useLanguage } from '../context/LanguageContext';

const ProductsPage = () => {
    const { t } = useLanguage();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            const res = await apiService.getProducts();
            setProducts(res.data);
        };
        fetchProducts();
    }, []);

    const breadcrumbItems = [ { name: t.home, path: '/' }, { name: t.products } ];

    return (
        <div>
            <PageHeader title={t.products.toUpperCase()} imageUrl="https://placehold.co/1920x1080/d1c7bc/ffffff?text=Our+Products" />
            <Breadcrumb items={breadcrumbItems} />
            <div className="bg-[#f4f4f2] py-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {products.map(product => (
                            <Link key={product._id} to={`/products/${product._id}`}>
                                <ProductCard product={product} />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ProductsPage;