<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class OpenLibraryService
{
    private const FIELDS = 'key,title,author_name,first_publish_year,cover_i';

    /** Books for one chapter. Returns ['books', 'hasMore', 'source'] */
    public function chapter(string $slug, int $page = 1): array
    {
        $chapter = config("narrative.chapters.$slug");
        abort_unless($chapter, 404);

        $page = $this->page($page);
        $key = "openlibrary:$slug:$page";

        if ($cached = Cache::get($key)) {
            return $cached + ['source' => 'cache'];
        }

        try {
            $payload = $this->request([
                'q' => $chapter['query'],
                'sort' => 'editions',
            ], $page);

            // Chapters change slowly: cache for the configured number of hours.
            Cache::put($key, $payload, now()->addHours(config('narrative.cache_hours')));
            Cache::forever("$key:stale", $payload);

            return $payload + ['source' => 'api'];
        } catch (\Throwable $e) {
            Log::warning("Open Library request failed for $slug page $page: " . $e->getMessage());

            if ($stale = Cache::get("$key:stale")) {
                return $stale + ['source' => 'stale-cache'];
            }

            return $this->fallbackChapter($slug, $page);
        }
    }

    /** Free-text search by title or author. */
    public function search(string $query, int $page = 1): array
    {
        $query = trim($query);
        $page = $this->page($page);
        $key = 'openlibrary:search:' . md5(mb_strtolower($query)) . ":$page";

        if ($cached = Cache::get($key)) {
            return $cached + ['source' => 'cache'];
        }

        try {
            $payload = $this->request(['q' => $query], $page);
            Cache::put($key, $payload, now()->addHour());

            return $payload + ['source' => 'api'];
        } catch (\Throwable $e) {
            Log::warning("Open Library search failed for \"$query\": " . $e->getMessage());

            return $this->fallbackSearch($query, $page);
        }
    }

    private function request(array $params, int $page): array
    {
        $perPage = config('narrative.per_page');
        $maxPages = config('narrative.max_pages');

        $response = Http::timeout(8)
            ->retry(2, 200)
            ->withHeaders(['User-Agent' => 'LibraryLog/1.0 (student project)'])
            ->get(config('narrative.base_url') . '/search.json', $params + [
                'fields' => self::FIELDS,
                'limit' => $perPage,
                'page' => $page,
            ])
            ->throw();

        $books = collect($response->json('docs', []))
            ->filter(fn ($d) => ! empty($d['key']) && ! empty($d['title']))
            ->map(fn ($d) => [
                'key' => str_replace('/works/', '', $d['key']),
                'title' => $d['title'],
                'author' => $d['author_name'][0] ?? null,
                'year' => $d['first_publish_year'] ?? null,
                'cover_id' => $d['cover_i'] ?? null,
            ])
            ->values()
            ->all();

        return [
            'books' => $books,
            'hasMore' => $page < $maxPages && ($page * $perPage) < (int) $response->json('numFound', 0),
        ];
    }

    private function page(int $page): int
    {
        return max(1, min($page, config('narrative.max_pages')));
    }

    private function seed(): array
    {
        $path = base_path('database/fallback/books.json');

        return File::exists($path) ? json_decode(File::get($path), true) : [];
    }

    private function fallbackChapter(string $slug, int $page): array
    {
        return [
            'books' => $page === 1 ? ($this->seed()[$slug] ?? []) : [],
            'hasMore' => false,
            'source' => 'fallback',
        ];
    }

    private function fallbackSearch(string $query, int $page): array
    {
        $needle = mb_strtolower($query);

        $books = collect($this->seed())
            ->flatten(1)
            ->filter(fn ($b) => str_contains(mb_strtolower($b['title']), $needle)
                || str_contains(mb_strtolower((string) $b['author']), $needle))
            ->values()
            ->all();

        return [
            'books' => $page === 1 ? $books : [],
            'hasMore' => false,
            'source' => 'fallback',
        ];
    }
}