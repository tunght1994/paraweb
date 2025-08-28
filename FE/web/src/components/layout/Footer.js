import React from 'react';
import { MapPin, Phone, Mail, Facebook, Youtube, Instagram } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();
    return (
        <footer className="bg-gray-800 text-gray-400 pt-20 pb-12">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 px-8">
                <div className="md:col-span-1">
                    <h3 className="text-2xl font-bold tracking-widest text-white mb-6">NAMAN</h3>
                    <h4 className="font-semibold text-white mb-4">{t.footerContact}</h4>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start"><MapPin size={16} className="mr-3 mt-1 flex-shrink-0" /><span>Văn Phòng: ...</span></li>
                        <li className="flex items-start"><MapPin size={16} className="mr-3 mt-1 flex-shrink-0" /><span>Nhà Máy: ...</span></li>
                        <li className="flex items-start"><Phone size={16} className="mr-3 mt-1 flex-shrink-0" /><span>+84.907.177.909</span></li>
                        <li className="flex items-start"><Mail size={16} className="mr-3 mt-1 flex-shrink-0" /><span>sales.agency@namanliving.com</span></li>
                    </ul>
                </div>
                <div className="hidden md:block"></div>
                <div className="md:col-span-1">
                    <h4 className="font-semibold text-white mb-4">{t.footerConnect}</h4>
                    <div className="flex space-x-4 mb-8">
                        <a href="#" className="hover:text-white"><Facebook size={20}/></a>
                        <a href="#" className="hover:text-white"><Youtube size={20}/></a>
                        <a href="#" className="hover:text-white"><Instagram size={20}/></a>
                    </div>
                    <h4 className="font-semibold text-white mb-4">{t.footerCopyright}</h4>
                    <p className="text-sm">©2023 Naman Living | Designed by Nhan Dinh</p>
                </div>
                <div className="md:col-span-1">
                    <h4 className="font-semibold text-white mb-4">{t.footerSubscribe}</h4>
                    <p className="text-sm mb-4">{t.footerSubscribeText}</p>
                    <form>
                        <input type="email" placeholder="Email..." className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:border-gray-400 mb-3" />
                        <button type="submit" className="w-full bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-md hover:bg-white transition-colors">{t.sendButton}</button>
                    </form>
                </div>
            </div>
        </footer>
    );
};
export default Footer;