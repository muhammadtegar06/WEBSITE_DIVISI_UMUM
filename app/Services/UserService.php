<?php

namespace App\Services;

use App\Models\User;
use App\Models\UserSession;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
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

    /**
     * Login user.
     *
     * @param array $data
     * @return string Token UUID
     * @throws Exception
     */
    public function loginUser(array $data)
    {
        if (empty($data['email']) || empty($data['password'])) {
            throw new Exception("email atau password salah");
        }

        $user = User::where('email', $data['email'])->first();

        if (!$user || !Hash::check($data['password'], $user->password)) {
            throw new Exception("email atau password salah");
        }

        $token = Str::uuid()->toString();

        UserSession::create([
            'token' => $token,
            'user_id' => $user->id,
        ]);

        return $token;
    }

    /**
     * Get current logged-in user by session token.
     *
     * @param string|null $token
     * @return array
     * @throws Exception
     */
    public function getCurrentUser(?string $token)
    {
        if (empty($token)) {
            throw new Exception("Token tidak valid");
        }

        $session = UserSession::where('token', $token)->first();

        if (!$session) {
            throw new Exception("Token tidak valid");
        }

        $user = User::find($session->user_id);

        if (!$user) {
            throw new Exception("Token tidak valid");
        }

        return [
            'id' => $user->id,
            'username' => $user->name,
            'email' => $user->email,
            'created_at' => $user->created_at,
        ];
    }

    /**
     * Logout user by deleting their session token.
     *
     * @param string|null $token
     * @return bool
     * @throws Exception
     */
    public function logoutUser(?string $token)
    {
        if (empty($token)) {
            throw new Exception("Token tidak valid");
        }

        $session = UserSession::where('token', $token)->first();

        if (!$session) {
            throw new Exception("Token tidak valid");
        }

        $session->delete();

        return true;
    }
}
