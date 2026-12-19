<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class ReadingLogFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'work_key' => 'OL' . fake()->unique()->numberBetween(1000, 999999) . 'W',
            'title' => fake()->sentence(3),
            'author' => fake()->name(),
            'cover_id' => null,
            'first_publish_year' => fake()->numberBetween(1700, 2020),
            'chapter' => 'classics',
            'status' => 'want',
            'rating' => null,
            'notes' => null,
        ];
    }
}
