<?php

namespace Tests\Feature;

use Tests\TestCase;

class HomePageTest extends TestCase
{
    public function test_home_page_returns_successful_inertia_response(): void
    {
        $response = $this->get('/');

        $response->assertOk();
        $response->assertSee('SMAN 34 Jakarta');
        $response->assertHeader('Vary', 'X-Inertia');
    }
}
