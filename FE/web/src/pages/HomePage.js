import React, { useState, useEffect } from 'react';
import apiService from '../api/apiService';
import HeroSlider from '../sections/HeroSlider';
import ProductsSection from '../sections/ProductsSection';
import CertificationsSection from '../sections/CertificationsSection';
import ClientsSection from '../sections/ClientsSection';
import RecommendedProductsSection from '../sections/RecommendedProductsSection';

export default function HomePage() {
    const [slides, setSlides] = useState([]);
    const [recommended, setRecommended] = useState([]);
    const [products, setProducts] = useState([]);
    const [certifications, setCertifications] = useState([]);
    const [clients, setClients] = useState([]);

    useEffect(() => {
        // Gọi các API một cách độc lập để tránh lỗi
        apiService.getSlides()
            .then(response => setSlides(response.data))
            .catch(error => console.error("API getSlides failed:", error));

        apiService.getRecommendedProducts()
            .then(response => setRecommended(response.data))
            .catch(error => console.error("API getRecommendedProducts failed:", error));

        apiService.getProducts()
            .then(response => setProducts(response.data))
            .catch(error => console.error("API getProducts failed:", error));

        apiService.getCertifications()
            .then(response => setCertifications(response.data))
            .catch(error => console.error("API getCertifications failed:", error));

        apiService.getClients()
            .then(response => setClients(response.data))
            .catch(error => console.error("API getClients failed:", error));
            
    }, []);

    return (
        <>
            <HeroSlider slides={slides} />
            <ProductsSection products={products} />
            <CertificationsSection certifications={certifications} />
            <ClientsSection clients={clients} />
            <RecommendedProductsSection products={recommended} />
        </>
    );
};