<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

it('shows four chapters from the API', function () {
    Cache::flush();
    Http::fake(['*' => Http::response([
        'numFound' => 40,
        'docs' => [['key' => '/works/OL1W', 'title' => 'Test Book', 'author_name' => ['A'], 'first_publish_year' => 1900, 'cover_i' => 1]],
    ])]);

    $this->get('/')->assertOk()->assertInertia(
        fn (Assert $page) => $page->component('story')
            ->has('chapters', 4)
            ->where('chapters.0.source', 'api')
            ->where('chapters.0.hasMore', true)
    );
});

it('falls back to seeded data when the API is down', function () {
    Cache::flush();
    Http::fake(['*' => Http::response([], 500)]);

    $this->get('/')->assertOk()->assertInertia(
        fn (Assert $page) => $page->component('story')
            ->has('chapters', 4)
            ->where('chapters.0.source', 'fallback')
            ->has('chapters.0.books', 4)
    );
});

it('returns 404 for an unknown chapter', function () {
    $this->getJson('/chapters/nope/books')->assertNotFound();
});
