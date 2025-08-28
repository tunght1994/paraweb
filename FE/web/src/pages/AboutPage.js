import React, { useState, useEffect } from 'react';
import apiService, { BASE_URL } from '../api/apiService';
import PageHeader from '../components/ui/PageHeader';
import Breadcrumb from '../components/ui/Breadcrumb';
import { useLanguage } from '../context/LanguageContext';

const AboutPage = () => {
    const { t } = useLanguage();
    const [content, setContent] = useState(null);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const res = await apiService.getAboutContent();
                setContent(res.data);
            } catch (error) {
                console.error("Lỗi khi tải nội dung trang Giới thiệu:", error);
            }
        };
        fetchContent();
    }, []);

    const breadcrumbItems = [
        { name: t.home, path: '/' },
        { name: t.about }
    ];

    if (!content) {
        return <div className="h-screen flex items-center justify-center">Đang tải...</div>;
    }

    return (
        <div>
            <PageHeader 
                title={t.aboutTitle} 
                imageUrl="https://placehold.co/1920x1080/4a5568/ffffff?text=Naman+Living" 
            />
            <Breadcrumb items={breadcrumbItems} />
            <div className="bg-white py-20">
                <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                    <div className="prose lg:prose-lg max-w-none text-gray-700">
                        <h2>{content.storyTitle}</h2>
                        <p>{content.storyP1}</p>
                        <p>{content.storyP2}</p>
                        <h3>{content.visionMissionTitle}</h3>
                        <p>{content.visionMissionP1}</p>
                    </div>
                    <div>
                        <img 
                            src={`${BASE_URL}${content.imageUrl}`} 
                            alt="Nghệ nhân đang làm việc" 
                            className="rounded-lg shadow-2xl w-full h-auto"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
export default AboutPage;