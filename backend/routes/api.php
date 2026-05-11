<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ParkingPlaceController;
use App\Http\Controllers\ParkingController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\SensorController;
use App\Http\Controllers\PinController;
use App\Http\Controllers\AbonnementController;
use App\Http\Controllers\PaiementController;
use App\Http\Controllers\ParkingSessionController;


Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::apiResource('parkingplaces', ParkingPlaceController::class);
Route::apiResource('parkings', ParkingController::class);

Route::post('/sensor', [SensorController::class, 'updateStatus']);
Route::post('/check-pin', [PinController::class, 'check']);


Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    
    Route::apiResource('paiements', PaiementController::class);
    Route::apiResource('abonnements', AbonnementController::class);
    Route::apiResource('users', UserController::class);
});



Route::get('/sessions', [ParkingSessionController::class, 'index']);
Route::post('/sessions', [ParkingSessionController::class, 'store']);

Route::post('/sessions/start/{pin}', [ParkingSessionController::class, 'start']);
Route::post('/sessions/ready/{pin}', [ParkingSessionController::class, 'readyToExit']);
Route::post('/sessions/end/{pin}', [ParkingSessionController::class, 'end']);

Route::get('/sessions/{id}', [ParkingSessionController::class, 'show']);
Route::delete('/sessions/{id}', [ParkingSessionController::class, 'destroy']);