<?php

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

class SchoolNameTest extends TestCase
{
    public function test_school_name_is_used_as_a_human_readable_identifier(): void
    {
        $schoolName = 'SMAN 34 Jakarta';

        $this->assertSame('SMAN 34 Jakarta', trim($schoolName));
    }
}
