<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ReadingLog extends Model
{
    use HasFactory;

    public const STATUSES = ['want', 'reading', 'finished'];

    protected $fillable = [
        'user_id', 'work_key', 'title', 'author', 'cover_id',
        'first_publish_year', 'chapter', 'status', 'rating', 'notes',
        'borrowed_at', 'due_at', 'return_to', 'returned_at',
    ];

    protected function casts(): array
    {
        return [
            'borrowed_at' => 'date:Y-m-d',
            'due_at' => 'date:Y-m-d',
            'returned_at' => 'date:Y-m-d',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}