import React from 'react';
import { Head } from '@inertiajs/react';

export default function GuestLayout({ title = 'Login', children }) {
    return (
        <div className="min-h-screen bg-[#f8fafb] flex flex-col justify-center items-center p-4 font-sans text-gray-900">
            <Head title={title} />
            <div className="w-full max-w-md">
                {children}
            </div>
        </div>
    );
}
