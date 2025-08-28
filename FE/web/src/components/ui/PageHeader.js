import React from 'react';

const PageHeader = ({ title, imageUrl }) => {
    return (
        <div className="relative h-64 md:h-80 flex items-center justify-center text-white">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${imageUrl})`, filter: 'brightness(0.6)' }}></div>
            <div className="absolute inset-0 bg-black opacity-30"></div>
            <div className="relative z-10 text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-wider">{title}</h1>
            </div>
        </div>
    );
}
export default PageHeader;