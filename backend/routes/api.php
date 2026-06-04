<?php

use App\Http\Controllers\AuthenticationController;
use App\Http\Controllers\admin\DashboardController;
use App\Http\Controllers\admin\ServiceController;
use App\Http\Controllers\admin\TempImageController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');


Route::post('/authenticate', [AuthenticationController::class, 'authenticate']);



// Route::group(['middleware' => ['auth:sanctum']], function () {
//     Route::get('/admin/dashboard', [DashboardController::class, 'index']);
//     Route::match(['get', 'post'], '/logout', [AuthenticationController::class, 'logout']);

//     Route::post('/admin/services', [ServiceController::class, 'store']);
// });

Route::middleware('auth:sanctum')->group(function () {

    Route::prefix('admin')->group(function () {

        Route::get('/dashboard', [DashboardController::class, 'index']);

        Route::apiResource('services', ServiceController::class)->only(['index', 'store']);
        Route::post('/temp-images', [TempImageController::class, 'store']);

    });

    Route::post('/logout', [AuthenticationController::class, 'logout']);
});
