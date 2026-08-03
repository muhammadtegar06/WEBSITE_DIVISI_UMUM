import React from 'react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Card from '../../Components/UI/Card';
import { PlaneTakeoff, Users, FileText, CheckCircle2 } from 'lucide-react';

export default function Index() {
    const statCards = [
        { title: 'Total Perjalanan', value: '142', icon: PlaneTakeoff, color: 'text-blue-600', bg: 'bg-blue-50' },
        { title: 'Personil Terlibat', value: '48', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
        { title: 'Menunggu Approval', value: '12', icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
        { title: 'Selesai', value: '115', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
    ];

    return (
        <AuthenticatedLayout title="Dashboard Perjalanan Dinas">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Modul Perjalanan Dinas</h1>
                <p className="text-sm text-gray-500 mt-1">Divisi UMUM PTPN IV - Sistem Rekap & Monitoring</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statCards.map((stat, i) => (
                    <Card key={i} className="flex items-center p-6 border-none shadow-sm">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${stat.bg}`}>
                            <stat.icon className={`w-6 h-6 ${stat.color}`} />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-500">{stat.title}</div>
                            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                        </div>
                    </Card>
                ))}
            </div>

            <Card className="border-none shadow-sm min-h-[400px] flex items-center justify-center bg-white">
                <div className="text-center text-gray-400">
                    <PlaneTakeoff className="w-16 h-16 mx-auto mb-4 text-teal-100" />
                    <h3 className="text-lg font-medium text-gray-900 mb-1">Area Kerja Utama</h3>
                    <p>Konten rekapitulasi data perjalanan dinas akan ditampilkan di sini.</p>
                </div>
            </Card>
        </AuthenticatedLayout>
    );
}
