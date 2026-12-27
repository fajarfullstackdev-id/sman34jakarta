<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'appName' => config('app.name', 'SMAN 34 Jakarta'),
    ]);
})->name('home');

Route::get('/admin-preview', function () {
    return Inertia::render('AdminPreview');
})->name('admin.preview');

Route::get('/portal-preview', function () {
    return Inertia::render('SchoolPortalPreview');
})->name('portal.preview');

Route::get('/parent-portal-preview', function () {
    return Inertia::render('ParentPortalPreview');
})->name('parent.portal.preview');
