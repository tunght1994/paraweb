import React from 'react';

const InputField = ({ label, name, type = 'text', value, onChange, required = false, placeholder = '' }) => {
    return (
      <div>
        <label htmlFor={name} className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
        {type === 'textarea' ? (
          <textarea 
            id={name} 
            name={name} 
            value={value} 
            onChange={onChange} 
            required={required} 
            placeholder={placeholder}
            rows="5" 
            className="w-full px-4 py-3 bg-transparent border-b border-gray-300 focus:outline-none focus:border-gray-800 transition"
          ></textarea>
        ) : (
          <input 
            type={type} 
            id={name} 
            name={name} 
            value={value} 
            onChange={onChange} 
            required={required} 
            placeholder={placeholder}
            className="w-full px-4 py-3 bg-transparent border-b border-gray-300 focus:outline-none focus:border-gray-800 transition" 
          />
        )}
      </div>
    );
};
export default InputField;