<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\SyncController;
use App\Http\Controllers\Api\DestinationApiController;

// ─── API v1 ───────────────────────────────────────────────────────────────────
Route::middleware(['auth:sanctum'])->prefix('v1')->group(function () {

    Route::get('/user', fn(Request $r) => $r->user());

    // ── Offline Sync Endpoint ──────────────────────────────────────────────────
    Route::post('/sync/{entity}', [SyncController::class, 'store'])->name('sync.store');
    Route::put('/sync/{entity}/{id}', [SyncController::class, 'update'])->name('sync.update');
    Route::delete('/sync/{entity}/{id}', [SyncController::class, 'destroy'])->name('sync.destroy');

    // ── Static Data (Offline Pull) ─────────────────────────────────────────────
    Route::get('/destinations', [DestinationApiController::class, 'index']);
    Route::get('/packages', [DestinationApiController::class, 'packages']);
});
