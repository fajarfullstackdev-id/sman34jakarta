<?php

use Illuminate\Support\Facades\Artisan;

Artisan::command('school:about', function () {
    $this->info(config('app.name', 'SMAN 34 Jakarta').' — Project Foundation');
})->purpose('Display the school platform project identity.');
