<?php

namespace Tests\Feature;

use Tests\TestCase;

class HomepageTest extends TestCase
{
    public function test_public_homepage_renders_successfully(): void
    {
        $response = $this->get('/');

        $response->assertOk();
        $response->assertInertia(fn ($page) => $page
            ->component('Welcome')
            ->has('appName')
        );
    }

    public function test_admin_preview_renders_successfully(): void
    {
        $response = $this->get('/admin-preview');

        $response->assertOk();
        $response->assertInertia(fn ($page) => $page
            ->component('AdminPreview')
        );
    }

    public function test_student_portal_preview_renders_successfully(): void
    {
        $response = $this->get('/portal-preview');

        $response->assertOk();
        $response->assertInertia(fn ($page) => $page
            ->component('SchoolPortalPreview')
        );
    }
    
    public function test_parent_portal_preview_renders_successfully(): void
    {
        $response = $this->get('/parent-portal-preview');

        $response->assertOk();
        $response->assertInertia(fn ($page) => $page
            ->component('ParentPortalPreview')
        );
    }
}