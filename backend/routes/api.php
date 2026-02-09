<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ScraperController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);

Route::post('/login', function() {
    return response()->json(['token' => 'mock-laravel-token']);
});

Route::post('/orders', function() {
    return response()->json(['message' => 'Order placed successfully']);
});

Route::post('/scrape', [ScraperController::class, 'scrape']);
