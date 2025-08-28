import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CircularSlider = ({ items, renderItem, itemsPerPage = 1, navStyle = 'simple' }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const totalPages = Math.ceil(items.length / itemsPerPage);

    const handlePrev = () => {
        setCurrentIndex(prev => (prev === 0 ? totalPages - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex(prev => (prev === totalPages - 1 ? 0 : prev + 1));
    };

    const navButtons = {
        simple: (
            <>
                <button onClick={handlePrev} className="text-gray-400 hover:text-gray-700 transition-colors mx-4"><ChevronLeft size={28} /></button>
                <div className="flex-grow overflow-hidden">
                    <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                        {Array.from({ length: totalPages }).map((_, pageIndex) => (
                            <div key={pageIndex} className="w-full flex-shrink-0 flex justify-around items-center">
                                {items.slice(pageIndex * itemsPerPage, (pageIndex + 1) * itemsPerPage).map((item) => renderItem(item))}
                            </div>
                        ))}
                    </div>
                </div>
                <button onClick={handleNext} className="text-gray-400 hover:text-gray-700 transition-colors mx-4"><ChevronRight size={28} /></button>
            </>
        ),
        outside: (
             <>
                <button onClick={handlePrev} className="absolute -left-4 z-20 bg-white shadow-md rounded-full p-2 hover:bg-gray-100 transition-colors"><ChevronLeft className="text-gray-600" /></button>
                <div className="w-full max-w-4xl overflow-hidden">
                     <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                        {Array.from({ length: totalPages }).map((_, pageIndex) => (
                            <div key={pageIndex} className="w-full flex-shrink-0 flex justify-around items-center">
                                {items.slice(pageIndex * itemsPerPage, (pageIndex + 1) * itemsPerPage).map((item) => renderItem(item))}
                            </div>
                        ))}
                    </div>
                </div>
                <button onClick={handleNext} className="absolute -right-4 z-20 bg-white shadow-md rounded-full p-2 hover:bg-gray-100 transition-colors"><ChevronRight className="text-gray-600" /></button>
            </>
        )
    };

    return (
        <div className="relative flex items-center justify-center">
            {navButtons[navStyle]}
        </div>
    );
};
export default CircularSlider;