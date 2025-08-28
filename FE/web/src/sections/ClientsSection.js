import React from 'react';
import SectionTitle from '../components/ui/SectionTitle';
import CircularSlider from '../components/ui/CircularSlider';
import { useLanguage } from '../context/LanguageContext';
import { BASE_URL } from '../api/apiService';

const ClientsSection = ({ clients }) => {
    const { t } = useLanguage();
    const renderClientItem = (client) => (
        <div key={client._id} className="px-4">
            <img src={`${BASE_URL}${client.imageUrl}`} alt={client.name} className="h-10 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
        </div>
    );

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto">
                <SectionTitle>{t.clientsTitle}</SectionTitle>
                <CircularSlider 
                    items={clients}
                    renderItem={renderClientItem}
                    itemsPerPage={4}
                    navStyle="simple"
                />
            </div>
        </section>
    );
};
export default ClientsSection;