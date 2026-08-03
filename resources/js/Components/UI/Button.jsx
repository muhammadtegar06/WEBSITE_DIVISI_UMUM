import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Button({ 
    type = 'button', 
    variant = 'primary', 
    isLoading = false, 
    disabled = false, 
    className = '', 
    children, 
    ...props 
}) {
    const baseStyle = "inline-flex items-center justify-center px-4 py-2 border rounded-lg font-semibold text-sm transition ease-in-out duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2";
    
    const variants = {
        primary: "bg-[#006670] border-transparent text-white hover:bg-[#0c616a] focus:ring-[#1594a2]",
        secondary: "bg-white border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-[#1594a2]"
    };

    const activeStyle = variants[variant] || variants.primary;
    const disabledStyle = (disabled || isLoading) ? "opacity-50 cursor-not-allowed" : "";

    return (
        <button
            type={type}
            disabled={disabled || isLoading}
            className={`${baseStyle} ${activeStyle} ${disabledStyle} ${className}`}
            {...props}
        >
            {isLoading && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
            {children}
        </button>
    );
}
