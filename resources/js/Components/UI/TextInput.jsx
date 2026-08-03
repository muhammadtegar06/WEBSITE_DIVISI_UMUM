import React, { useState, forwardRef } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const TextInput = forwardRef(({
    type = 'text',
    label,
    error,
    className = '',
    ...props
}, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;

    return (
        <div className={`flex flex-col space-y-1 ${className}`}>
            {label && (
                <label className="text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    type={inputType}
                    ref={ref}
                    className={`
                        w-full rounded-lg border px-4 py-2.5 outline-none transition-colors
                        ${error ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500' : 'border-gray-300 focus:border-[#006670] focus:ring-1 focus:ring-[#006670]'}
                        ${isPassword ? 'pr-10' : ''}
                    `}
                    {...props}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                        aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                )}
            </div>
            {error && (
                <p className="text-sm text-red-500 mt-1">{error}</p>
            )}
        </div>
    );
});

export default TextInput;
