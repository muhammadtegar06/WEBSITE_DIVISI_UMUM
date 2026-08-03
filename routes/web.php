<?php

use Illuminate\Support\Facades\Route;

use Inertia\Inertia;
use Illuminate\Foundation\Application;

Route::get('/', function () {
    return redirect('/login');
});

Route::inertia('/login', 'Auth/Login')->name('login');
Route::inertia('/perjadin', 'Perjadin/Index')->name('perjadin');
