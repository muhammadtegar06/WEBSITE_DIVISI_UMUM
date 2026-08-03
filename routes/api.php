<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/users', [\App\Http\Controllers\Api\UserController::class, 'register']);
Route::post('/login', [\App\Http\Controllers\Api\UserController::class, 'login']);
Route::get('/current', [\App\Http\Controllers\Api\UserController::class, 'current']);
Route::delete('/users/logout', [\App\Http\Controllers\Api\UserController::class, 'logout']);
