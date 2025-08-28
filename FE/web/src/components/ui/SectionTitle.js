import React from 'react';

const SectionTitle = ({ children }) => {
    return (
        <div className="text-center mb-10">
            <h2 className="text-2xl font-light tracking-[0.3em] uppercase text-gray-800">
                {children}
            </h2>
            <div className="w-16 h-px bg-gray-300 mx-auto mt-3"></div>
        </div>
    );
};
export default SectionTitle;
