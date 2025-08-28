import React, { useState } from 'react';
import apiService from '../api/apiService'; // Sửa lại để dùng apiService
import InputField from '../components/ui/InputField';
import SectionTitle from '../components/ui/SectionTitle';
import { useLanguage } from '../context/LanguageContext';

const ContactPage = () => {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', company: '', message: ''
    });
    const [status, setStatus] = useState({ submitted: false, message: '', error: false });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ submitted: true, message: 'Đang gửi...', error: false });
        try {
            const res = await apiService.sendMessage(formData); // Sửa lại để dùng apiService
            setStatus({ submitted: true, message: res.data.message, error: false });
            setFormData({ name: '', email: '', phone: '', company: '', message: '' });
        } catch (error) {
            setStatus({ submitted: true, message: 'Gửi tin nhắn thất bại. Vui lòng thử lại.', error: true });
        }
    };

    return (
        <div className="bg-[#f4f4f2] py-20">
            <div className="container mx-auto px-6">
                <SectionTitle>{t.contactTitle}</SectionTitle>
                
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white p-8 md:p-12 rounded-lg shadow-sm mb-20">
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                            <InputField label={t.contactFormName} name="name" value={formData.name} onChange={handleChange} required />
                            <InputField label={t.contactFormEmail} name="email" type="email" value={formData.email} onChange={handleChange} required />
                            <InputField label={t.contactFormPhone} name="phone" value={formData.phone} onChange={handleChange} required />
                            <InputField label={t.contactFormCompany} name="company" value={formData.company} onChange={handleChange} />
                            <div className="md:col-span-2">
                                <InputField label={t.contactFormMessage} name="message" type="textarea" value={formData.message} onChange={handleChange} required />
                            </div>
                            <div className="md:col-span-2 flex justify-start">
                                <button type="submit" className="bg-gray-800 text-white font-semibold py-3 px-12 rounded-md hover:bg-gray-700 transition-colors">
                                    {t.contactFormSend}
                                </button>
                            </div>
                        </form>
                        {status.submitted && (
                            <p className={`mt-6 text-center font-medium ${status.error ? 'text-red-600' : 'text-green-600'}`}>
                                {status.message}
                            </p>
                        )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="bg-white p-8 rounded-lg shadow-sm">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">{t.officeTitle}</h3>
                            <div className="prose prose-sm max-w-none text-gray-600 mb-6">
                                <ul>
                                    <li><b>{t.address}:</b> 57 Nguyễn Du, Bến Nghé, Quận 1, Hồ Chí Minh, Việt Nam</li>
                                    <li><b>{t.contactInfo}:</b></li>
                                    <li>Email: hang.nguyen@namanliving.com</li>
                                    <li>SĐT: +84 907177909 (Ms. Hằng Nguyễn - Giám Đốc)</li>
                                </ul>
                            </div>
                            <div className="rounded-lg overflow-hidden border">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.447999595896!2d106.69791987588355!3d10.77699238937184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f384f31996b%3A0x2876a358392d004d!2zNTcgTmd1eeG7hW4gRHUsIEPhu5FuZyDEkOG7i2EsIFF14bqtbiAxLCBUaMOgbmggcGjhu5EgSOG7kyBDaMOtIE1pbmgsIFZp4buHdCBOYW0!5e0!3m2!1svi!2s!4v1724665858961!5m2!1svi!2s" width="100%" height="350" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                            </div>
                        </div>
                         <div className="bg-white p-8 rounded-lg shadow-sm">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">{t.factoryTitle}</h3>
                            <div className="prose prose-sm max-w-none text-gray-600 mb-6">
                               <ul>
                                    <li><b>{t.address}:</b> Ấp Tân Cang, Phường Phước Tân, Tp. Biên Hòa, Tỉnh Đồng Nai, Việt Nam</li>
                                    <li><b>{t.contactInfo}:</b></li>
                                    <li>Email: hang.nguyen@namanliving.com</li>
                                    <li>SĐT: +84 907177909 (Ms. Hằng Nguyễn - Giám Đốc)</li>
                                </ul>
                            </div>
                            <div className="rounded-lg overflow-hidden border">
                               <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.990425211244!2d106.7877045152802!3d11.11674475489814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3174cc8e35a396e3%3A0x19226c265e317e0c!2zUGhhbiBDaHUgVHJpbmgsIExhbmcgQW4sIFTDom4gVXnDqm4sIELDrG5oIETGsMahbmcsIFZp4buHdCBOYW0!5e0!3m2!1svi!2s!4v1662541112345!5m2!1svi!2s" width="100%" height="350" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ContactPage;