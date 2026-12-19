<?php

namespace App\Http\Requests;

use App\Models\ReadingLog;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreReadingLogRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'work_key' => [
                'required', 'string', 'max:100',
                Rule::unique('reading_logs', 'work_key')->where('user_id', $this->user()->id),
            ],
            'title' => ['required', 'string', 'max:255'],
            'author' => ['nullable', 'string', 'max:255'],
            'cover_id' => ['nullable', 'integer', 'min:1'],
            'first_publish_year' => ['nullable', 'integer', 'min:0', 'max:2100'],
            'chapter' => ['nullable', 'string', 'max:50'],
            'status' => ['required', Rule::in(ReadingLog::STATUSES)],
            'rating' => ['nullable', 'integer', 'between:1,5'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'borrowed_at' => ['nullable', 'date', 'required_with:due_at,returned_at'],
            'due_at' => ['nullable', 'date', 'after_or_equal:borrowed_at'],
            'return_to' => ['nullable', 'string', 'max:255'],
            'returned_at' => ['nullable', 'date', 'after_or_equal:borrowed_at'],
        ];
    }

    public function messages(): array
    {
        return [
            'work_key.unique' => 'This book is already in your log.',
            'borrowed_at.required_with' => 'Add the date you borrowed the book.',
            'due_at.after_or_equal' => 'The due date must be on or after the borrowed date.',
            'returned_at.after_or_equal' => 'The returned date must be on or after the borrowed date.',
        ];
    }
}