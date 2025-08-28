import React from 'react';
import SectionTitle from '../components/ui/SectionTitle';
import CircularSlider from '../components/ui/CircularSlider';
import { useLanguage } from '../context/LanguageContext';
import { BASE_URL } from '../api/apiService';

const CertificationsSection = ({ certifications }) => {
    const { t } = useLanguage();

    const renderCertificationItem = (cert) => (
        <div key={cert._id} className="px-4">
            <img src={`${BASE_URL}${cert.imageUrl}`} alt={cert.name} className="h-12 w-auto object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
        </div>
    );

    return (
        <section className="py-24 bg-gray-50">
            <div className="container mx-auto">
                <SectionTitle>{t.certificationsTitle}</SectionTitle>
                <CircularSlider 
                    items={certifications}
                    renderItem={renderCertificationItem}
                    itemsPerPage={5}
                    navStyle="simple"
                />
            </div>
        </section>
    );
};
export default CertificationsSection;
