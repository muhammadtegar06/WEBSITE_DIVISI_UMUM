import React, { useEffect, useState } from 'react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

export default function Toast({ 
    message, 
    type = 'success', 
    duration = 3000, 
    onClose 
}) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        if (duration) {
            const timer = setTimeout(() => {
                setIsVisible(false);
                setTimeout(onClose, 300); // Wait for transition
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [duration, onClose]);

    if (!message) return null;

    const styles = {
        success: 'bg-green-50 border-green-200 text-green-800',
        error: 'bg-red-50 border-red-200 text-red-800'
    };

    return (
        <div 
            className={`fixed top-4 right-4 z-50 flex items-center p-4 rounded-lg border shadow-sm transition-all duration-300 ${styles[type]} ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
            role="alert"
        >
            <div className="mr-3">
                {type === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                )}
            </div>
            <div className="text-sm font-medium mr-4">{message}</div>
            <button 
                onClick={() => {
                    setIsVisible(false);
                    setTimeout(onClose, 300);
                }}
                className="ml-auto -mx-1.5 -my-1.5 rounded-lg p-1.5 inline-flex h-8 w-8 hover:bg-black/5 focus:ring-2 focus:outline-none"
            >
                <X className="w-4 h-4" />
            </button>
        </div>
    );
}
