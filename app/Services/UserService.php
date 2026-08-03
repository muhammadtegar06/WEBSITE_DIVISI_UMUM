<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Exception;

class UserService
{
    /**
     * Registrasi user baru.
     *
     * @param array $data
     * @return User
     * @throws Exception
     */
    public function registerUser(array $data)
    {
        // Validasi kelengkapan data (bisa juga ditaruh di FormRequest, 
        // tapi sesuai requirement kita simpan logic di sini jika tidak menggunakan FormRequest).
        if (empty($data['name']) || empty($data['email']) || empty($data['password'])) {
            throw new Exception("Input tidak lengkap");
        }

        // Cek duplikasi email
        $existingUser = User::where('email', $data['email'])->first();
        if ($existingUser) {
            throw new Exception("email telah terdaftar");
        }

        // Create user
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

        return $user;
    }
}
