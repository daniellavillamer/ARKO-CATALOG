<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Auth\AuthController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\ItemController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\ConditionReportController;
use App\Http\Controllers\Api\CollectionController;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\PortalController;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

Route::prefix('auth')->group(function () {
    Route::post('login', [AuthController::class, 'login']);
});

Route::prefix('portal')->group(function () {
    Route::get('items', [PortalController::class, 'items']);
    Route::get('items/{id}', [PortalController::class, 'item']);
    Route::get('collections', [PortalController::class, 'collections']);
});

/*
|--------------------------------------------------------------------------
| Authenticated Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function () {
    Route::post('auth/logout', [AuthController::class, 'logout']);

    // Users - Curator only
    Route::middleware('curator')->group(function () {
        Route::get('users', [UserController::class, 'index']);
        Route::post('users', [UserController::class, 'store']);
        Route::patch('users/{id}/status', [UserController::class, 'toggleStatus']);
    });

    // Items - Staff and Curator can create/edit
    Route::get('items', [ItemController::class, 'index']);
    Route::get('items/{id}', [ItemController::class, 'show']);
    Route::get('items/{id}/reviews', [ItemController::class, 'reviews']);

    Route::middleware('curator_or_staff')->group(function () {
        Route::post('items', [ItemController::class, 'store']);
        Route::patch('items/{id}', [ItemController::class, 'update']);
        Route::patch('items/{id}/submit', [ItemController::class, 'submit']);
    });

    Route::middleware('curator')->group(function () {
        Route::patch('items/{id}/archive', [ItemController::class, 'archive']);
        Route::patch('items/{id}/approve', [ItemController::class, 'approve']);
        Route::patch('items/{id}/reject', [ItemController::class, 'reject']);
    });

    // Media
    Route::post('media/upload', [MediaController::class, 'upload']);
    Route::get('media/{itemId}', [MediaController::class, 'show']);

    // Reviews - Curator only
    Route::middleware('curator')->group(function () {
        Route::post('reviews', [ReviewController::class, 'store']);
        Route::get('reviews/{itemId}', [ReviewController::class, 'show']);
    });

    // Condition Reports
    Route::get('condition-reports', [ConditionReportController::class, 'index']);
    Route::get('condition-reports/{id}', [ConditionReportController::class, 'show']);

    Route::middleware('curator_or_staff')->group(function () {
        Route::post('condition-reports', [ConditionReportController::class, 'store']);
        Route::patch('condition-reports/{id}', [ConditionReportController::class, 'update']);
        Route::patch('condition-reports/{id}/submit', [ConditionReportController::class, 'submit']);
    });

    Route::middleware('curator')->group(function () {
        Route::patch('condition-reports/{id}/approve', [ConditionReportController::class, 'approve']);
        Route::patch('condition-reports/{id}/reject', [ConditionReportController::class, 'reject']);
    });

    // Collections
    Route::get('collections', [CollectionController::class, 'index']);
    Route::get('collections/{id}', [CollectionController::class, 'show']);

    Route::middleware('curator_or_staff')->group(function () {
        Route::post('collections', [CollectionController::class, 'store']);
        Route::patch('collections/{id}', [CollectionController::class, 'update']);
        Route::patch('collections/{id}/submit', [CollectionController::class, 'submit']);
    });

    Route::middleware('curator')->group(function () {
        Route::patch('collections/{id}/archive', [CollectionController::class, 'archive']);
        Route::patch('collections/{id}/approve', [CollectionController::class, 'approve']);
        Route::patch('collections/{id}/publish', [CollectionController::class, 'publish']);
        Route::patch('collections/{id}/reject', [CollectionController::class, 'reject']);
    });

    Route::post('collections/{id}/items', [CollectionController::class, 'addItems']);
    Route::delete('collections/{id}/items/{itemId}', [CollectionController::class, 'removeItem']);
});
