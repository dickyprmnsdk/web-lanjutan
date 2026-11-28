<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use Illuminate\Support\Facades\Route;

Route::post('register', [AuthController::class, 'register'])
    ->middleware('throttle:5,1')
    ->name('api.register');

Route::post('login', [AuthController::class, 'login'])
    ->middleware('throttle:5,1')
    ->name('api.login');

Route::middleware('auth:sanctum')->group(function () {
    Route::get('me', [AuthController::class, 'me'])->name('api.me');
    Route::get('dashboard', [DashboardController::class, 'index'])->name('api.dashboard');
    Route::post('logout', [AuthController::class, 'logout'])->name('api.logout');
});
