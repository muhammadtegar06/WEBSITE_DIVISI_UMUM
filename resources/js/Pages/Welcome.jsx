import React from 'react';
import { Head } from '@inertiajs/react';
import { Settings } from 'lucide-react';
import { LineChart, Line, CartesianGrid, XAxis, YAxis } from 'recharts';

const data = [
  { name: 'Jan', uv: 400 },
  { name: 'Feb', uv: 300 },
  { name: 'Mar', uv: 500 },
];

export default function Welcome({ laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="Welcome" />
            <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col items-center justify-center p-6">
                <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-8 space-y-8 border border-gray-100">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Laravel 12 + Inertia + React</h1>
                            <p className="mt-2 text-gray-500">PTPN IV - Divisi Umum</p>
                        </div>
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
                            <Settings className="w-8 h-8" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                            <h2 className="text-lg font-semibold text-gray-800 mb-4">System Info</h2>
                            <ul className="space-y-3">
                                <li className="flex justify-between">
                                    <span className="text-gray-500">Laravel Version</span>
                                    <span className="font-medium text-gray-900">{laravelVersion}</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="text-gray-500">PHP Version</span>
                                    <span className="font-medium text-gray-900">{phpVersion}</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex flex-col items-center justify-center">
                             <h2 className="text-lg font-semibold text-gray-800 mb-4 w-full text-left">Sample Chart</h2>
                             <LineChart width={300} height={150} data={data}>
                                <Line type="monotone" dataKey="uv" stroke="#3b82f6" strokeWidth={2} />
                                <CartesianGrid stroke="#e5e7eb" />
                                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                                <YAxis stroke="#9ca3af" fontSize={12} />
                             </LineChart>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
