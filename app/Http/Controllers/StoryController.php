<?php

namespace App\Http\Controllers;

use App\Models\ReadingLog;
use App\Services\OpenLibraryService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Inertia\Inertia;
use Inertia\Response;

class StoryController extends Controller
{
    public function index(Request $request, OpenLibraryService $library): Response
    {
        $start = microtime(true);

        $chapters = collect(config('narrative.chapters'))
            ->map(function (array $chapter, string $slug) use ($library) {
                $result = $library->chapter($slug, 1);

                return Arr::except($chapter, ['query']) + [
                    'slug' => $slug,
                    'books' => $result['books'],
                    'hasMore' => $result['hasMore'],
                    'source' => $result['source'],
                ];
            })
            ->values();

        return Inertia::render('story', [
            'intro' => config('narrative.intro'),
            'chapters' => $chapters,
            'savedKeys' => ReadingLog::where('user_id', $request->user()->id)->pluck('work_key'),
            'loadMs' => (int) round((microtime(true) - $start) * 1000),
        ]);
    }

    public function books(Request $request, string $slug, OpenLibraryService $library): JsonResponse
    {
        return response()->json($library->chapter($slug, (int) $request->query('page', 1)));
    }

    public function search(Request $request, OpenLibraryService $library): JsonResponse
    {
        $data = $request->validate([
            'q' => ['required', 'string', 'min:2', 'max:100'],
            'page' => ['nullable', 'integer', 'min:1', 'max:5'],
        ]);

        return response()->json($library->search($data['q'], (int) ($data['page'] ?? 1)));
    }
}