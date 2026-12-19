<?php

use App\Http\Controllers\PasswordCodeController;
use App\Http\Controllers\ReadingLogController;
use App\Http\Controllers\StoryController;
use Illuminate\Support\Facades\Route;

// Password reset with a 6-digit code sent by email.
Route::middleware('guest')->group(function () {
    Route::get('/password-code', [PasswordCodeController::class, 'show'])->name('password-code.show');
    Route::post('/password-code/send', [PasswordCodeController::class, 'send'])
        ->middleware('throttle:5,1')->name('password-code.send');
    Route::post('/password-code/reset', [PasswordCodeController::class, 'reset'])
        ->middleware('throttle:10,1')->name('password-code.reset');
});

// Everything else needs a login, so logging out sends you straight back to the login page.
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/', [StoryController::class, 'index'])->name('home');
    Route::get('/books/search', [StoryController::class, 'search'])->name('books.search');
    Route::get('/chapters/{slug}/books', [StoryController::class, 'books'])->name('chapters.books');

    // Kept so the starter kit's post-login redirect still works.
    Route::get('dashboard', fn () => redirect()->route('home'))->name('dashboard');

    Route::resource('logs', ReadingLogController::class)->only(['index', 'store', 'update', 'destroy']);
});

require __DIR__ . '/settings.php';