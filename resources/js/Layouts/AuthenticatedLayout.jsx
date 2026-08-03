import React, { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Bell, Search, LogOut, Menu, X, User, Plane, Edit3, Upload, ClipboardList, LineChart, DollarSign, Coffee } from 'lucide-react';
import api from '../Utils/api';
import Toast from '../Components/UI/Toast';

export default function AuthenticatedLayout({ title = 'Dashboard', children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.visit('/login');
            return;
        }

        // Fetch current user on mount
        const fetchUser = async () => {
            try {
                const response = await api.get('/api/current');
                setUser(response.data.data);
            } catch (error) {
                // Interceptor in api.js handles 401 redirect
                console.error("Failed to fetch user", error);
                setToast({ message: "Gagal memuat profil pengguna. Periksa koneksi Anda.", type: 'error' });
            }
        };
        fetchUser();
    }, []);

    const handleLogout = async () => {
        try {
            await api.delete('/api/users/logout');
            localStorage.removeItem('token');
            router.visit('/login');
        } catch (error) {
            setToast({ message: "Gagal logout. Silakan coba lagi.", type: 'error' });
        }
    };

    const NavItem = ({ href, icon: Icon, active, label, isChild = false, disabled = false }) => {
        const baseStyle = `flex items-center w-full px-4 py-2.5 rounded-lg transition-colors ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`;
        const activeStyle = active ? 'bg-[#006670] text-white' : 'text-teal-100 hover:bg-[#006670] hover:text-white';
        const paddingStyle = isChild ? 'pl-11 text-sm' : '';
        
        const Content = (
            <div className={`${baseStyle} ${activeStyle} ${paddingStyle}`}>
                {Icon && <Icon className="w-5 h-5 mr-3" />}
                <span className="font-medium">{label}</span>
            </div>
        );

        if (disabled) return Content;

        return (
            <Link href={href} className="block w-full">
                {Content}
            </Link>
        );
    };

    return (
        <div className="min-h-screen bg-[#f8fafb] font-sans flex text-gray-800">
            <Head title={title} />
            
            {toast && (
                <Toast 
                    message={toast.message} 
                    type={toast.type} 
                    onClose={() => setToast(null)} 
                />
            )}

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed top-0 left-0 z-50 h-screen w-[280px] bg-[#0c616a] text-white flex flex-col
                transition-transform duration-300 ease-in-out lg:translate-x-0
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="flex items-center justify-between h-16 px-6 bg-[#006670]/30">
                    <span className="text-lg font-bold tracking-wider">DIVISI UMUM PTPN IV</span>
                    <button className="lg:hidden p-1 text-teal-100 hover:text-white" onClick={() => setIsSidebarOpen(false)} aria-label="Tutup menu navigasi">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                    <div className="px-4 text-xs font-semibold text-teal-200/70 uppercase tracking-wider mb-3 mt-4">
                        MAIN MENU
                    </div>
                    
                    <NavItem href="/perjadin" icon={Plane} label="Perjalanan Dinas" active={window.location.pathname.startsWith('/perjadin')} />
                    <NavItem href="#" icon={Edit3} label="Input Manual" isChild disabled />
                    <NavItem href="#" icon={Upload} label="Upload Data Excel" isChild disabled />
                    <NavItem href="#" icon={ClipboardList} label="Rekap & Monitoring" isChild disabled />

                    <div className="px-4 text-xs font-semibold text-teal-200/70 uppercase tracking-wider mb-3 mt-6">
                        LAINNYA
                    </div>
                    
                    <NavItem href="#" icon={LineChart} label="RKAP" disabled />
                    <NavItem href="#" icon={DollarSign} label="Pencairan SPPD" disabled />
                    <NavItem href="#" icon={Coffee} label="Petty Cash & Supir" disabled />
                </div>
                
                <div className="p-4 bg-[#006670]/20">
                    <div className="text-xs text-center text-teal-100/70">
                        &copy; 2026 PTPN IV
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 lg:ml-[280px] flex flex-col min-w-0">
                {/* Topbar */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 z-30 sticky top-0 shadow-sm">
                    <div className="flex items-center flex-1">
                        <button 
                            className="lg:hidden p-2 -ml-2 mr-4 text-gray-500 hover:bg-gray-100 rounded-lg"
                            onClick={() => setIsSidebarOpen(true)}
                            aria-label="Buka menu navigasi"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        
                        <div className="max-w-md w-full relative hidden sm:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input 
                                type="text" 
                                placeholder="Cari data perjalanan dinas..." 
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 border-transparent rounded-lg text-sm focus:bg-white focus:border-[#006670] focus:ring-1 focus:ring-[#006670] transition-colors"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors" aria-label="Notifikasi">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        
                        <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>
                        
                        <div className="flex items-center space-x-3">
                            <div className="hidden text-right sm:block">
                                <div className="text-sm font-semibold text-gray-700">{user?.username || 'Memuat...'}</div>
                                <div className="text-xs text-gray-500">{user?.email || ''}</div>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-[#006670]/10 flex items-center justify-center text-[#006670] overflow-hidden">
                                {user ? (
                                    <span className="font-bold text-sm">{user.username.charAt(0).toUpperCase()}</span>
                                ) : (
                                    <User className="w-5 h-5" />
                                )}
                            </div>
                            
                            <button 
                                onClick={handleLogout}
                                className="p-2 ml-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors title='Logout'"
                                aria-label="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 lg:p-8 overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
}
