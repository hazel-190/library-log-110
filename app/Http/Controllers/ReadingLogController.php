<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreReadingLogRequest;
use App\Http\Requests\UpdateReadingLogRequest;
use App\Models\ReadingLog;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class ReadingLogController extends Controller
{
    public function index(Request $request): Response
    {
        $userId = $request->user()->id;
        $status = $request->query('status');
        $today = today()->toDateString();

        $logs = ReadingLog::where('user_id', $userId)
            ->when($status === 'borrowed', fn ($q) => $q
                ->whereNotNull('borrowed_at')
                ->whereNull('returned_at')
                ->orderByRaw('due_at asc nulls last'))
            ->when(in_array($status, ReadingLog::STATUSES, true), fn ($q) => $q->where('status', $status))
            ->latest()
            ->paginate(8)
            ->withQueryString();

        $byStatus = ReadingLog::where('user_id', $userId)
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $out = ReadingLog::where('user_id', $userId)->whereNotNull('borrowed_at')->whereNull('returned_at');

        return Inertia::render('library/index', [
            'logs' => $logs,
            'filter' => $status,
            'today' => $today,
            'counts' => [
                'all' => $byStatus->sum(),
                'want' => $byStatus['want'] ?? 0,
                'reading' => $byStatus['reading'] ?? 0,
                'finished' => $byStatus['finished'] ?? 0,
                'borrowed' => (clone $out)->count(),
                'overdue' => (clone $out)->whereDate('due_at', '<', $today)->count(),
            ],
        ]);
    }

    public function store(StoreReadingLogRequest $request): RedirectResponse
    {
        ReadingLog::create($request->validated() + ['user_id' => $request->user()->id]);

        return back();
    }

    public function update(UpdateReadingLogRequest $request, ReadingLog $log): RedirectResponse
    {
        Gate::authorize('update', $log);

        $log->update($request->validated());

        return back();
    }

    public function destroy(ReadingLog $log): RedirectResponse
    {
        Gate::authorize('delete', $log);

        $log->delete();

        return back();
    }
}