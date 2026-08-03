<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\UserService;
use Exception;

class UserController extends Controller
{
    protected $userService;

    public function __construct(UserService $userService)
    {
        $this->userService = $userService;
    }

    public function register(Request $request)
    {
        try {
            $this->userService->registerUser($request->all());
            
            return response()->json([
                'data' => 'ok'
            ], 200);
        } catch (Exception $e) {
            // Kita kembalikan string error dari throw exception di Service.
            // Sesuai requirement, message: "email telah terdaftar"
            return response()->json([
                'data' => $e->getMessage()
            ], 400); // 400 Bad Request
        }
    }
    public function login(Request $request)
    {
        try {
            $token = $this->userService->loginUser($request->all());
            
            return response()->json([
                'data' => $token
            ], 200);
        } catch (Exception $e) {
            return response()->json([
                'data' => $e->getMessage()
            ], 401);
        }
    }

    public function current(Request $request)
    {
        try {
            $token = $request->bearerToken();
            $user = $this->userService->getCurrentUser($token);

            return response()->json([
                'data' => $user
            ], 200);
        } catch (Exception $e) {
            return response()->json([
                'ERROR' => 'Unauthorized',
                'message' => $e->getMessage()
            ], 401);
        }
    }

    public function logout(Request $request)
    {
        try {
            $token = $request->bearerToken();
            $this->userService->logoutUser($token);

            return response()->json([
                'data' => 'OK'
            ], 200);
        } catch (Exception $e) {
            return response()->json([
                'ERROR' => 'Unauthorized',
                'message' => $e->getMessage()
            ], 401);
        }
    }
}
