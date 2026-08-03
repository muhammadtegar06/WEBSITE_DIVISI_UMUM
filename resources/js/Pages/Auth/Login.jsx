import React, { useState, useEffect } from 'react';
import { Head, router } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';
import Card from '../../Components/UI/Card';
import TextInput from '../../Components/UI/TextInput';
import Button from '../../Components/UI/Button';
import Toast from '../../Components/UI/Toast';
import api from '../../Utils/api';
import { Leaf } from 'lucide-react';

export default function Login() {
    const [data, setData] = useState({
        email: '',
        password: '',
        remember: false,
    });
    const [errors, setErrors] = useState({});
    const [processing, setProcessing] = useState(false);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        if (localStorage.getItem('token')) {
            router.visit('/perjadin');
        }
    }, []);

    const submit = async (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        try {
            const response = await api.post('/api/login', {
                email: data.email,
                password: data.password
            });
            
            // Simpan token ke localStorage
            if (response.data && response.data.data) {
                localStorage.setItem('token', response.data.data);
                router.visit('/perjadin');
            } else {
                setToast({ message: "Format respons server tidak valid.", type: 'error' });
                setProcessing(false);
            }
        } catch (error) {
            setProcessing(false);
            if (error.response && error.response.status === 401) {
                const errorMessage = error.response.data.data || "Email atau password salah";
                setToast({ message: errorMessage, type: 'error' });
                setErrors({ email: errorMessage, password: ' ' }); // Spasi agar field password ikut ber-border merah
            } else {
                setToast({ message: "Terjadi kesalahan koneksi.", type: 'error' });
            }
        }
    };

    return (
        <GuestLayout title="Login">
            {toast && (
                <Toast 
                    message={toast.message} 
                    type={toast.type} 
                    onClose={() => setToast(null)} 
                />
            )}

            <Card className="shadow-lg border-none mt-10">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-[#006670]/10 rounded-2xl flex items-center justify-center mb-4">
                        <Leaf className="w-8 h-8 text-[#006670]" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#0c616a] tracking-tight">DIVISI UMUM PTPN IV</h2>
                    <p className="text-sm text-gray-500 mt-2 text-center">Sistem Rekap & Monitoring Perjalanan Dinas</p>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <TextInput
                        id="email"
                        type="email"
                        label="Email Pengguna"
                        value={data.email}
                        onChange={(e) => setData({ ...data, email: e.target.value })}
                        required
                        autoComplete="email"
                        placeholder="budiman@localhost"
                        error={errors.email}
                    />

                    <TextInput
                        id="password"
                        type="password"
                        label="Kata Sandi"
                        value={data.password}
                        onChange={(e) => setData({ ...data, password: e.target.value })}
                        required
                        autoComplete="current-password"
                        placeholder="Masukkan kata sandi"
                        error={errors.password}
                    />

                    <div className="flex items-center justify-between">
                        <label className="flex items-center">
                            <input
                                type="checkbox"
                                name="remember"
                                checked={data.remember}
                                onChange={(e) => setData({ ...data, remember: e.target.checked })}
                                className="rounded border-gray-300 text-[#006670] shadow-sm focus:ring-[#006670]"
                            />
                            <span className="ml-2 text-sm text-gray-600">Ingat saya</span>
                        </label>
                    </div>

                    <Button 
                        type="submit" 
                        className="w-full py-3" 
                        isLoading={processing}
                    >
                        Masuk ke Sistem
                    </Button>
                </form>
            </Card>
        </GuestLayout>
    );
}
