<?php

namespace App\Http\Requests;

use App\Models\ReadingLog;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateReadingLogRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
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
            'borrowed_at.required_with' => 'Add the date you borrowed the book.',
            'due_at.after_or_equal' => 'The due date must be on or after the borrowed date.',
            'returned_at.after_or_equal' => 'The returned date must be on or after the borrowed date.',
        ];
    }
}