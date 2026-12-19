<?php

use App\Models\ReadingLog;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

function logPayload(array $overrides = []): array
{
    return array_merge([
        'work_key' => 'OL1W',
        'title' => 'Frankenstein',
        'author' => 'Mary Shelley',
        'first_publish_year' => 1818,
        'chapter' => 'scifi',
        'status' => 'want',
    ], $overrides);
}

it('redirects guests to login', function () {
    $this->get('/logs')->assertRedirect('/login');
    $this->post('/logs', logPayload())->assertRedirect('/login');
});

it('creates a log entry', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->post('/logs', logPayload())->assertRedirect();

    $this->assertDatabaseHas('reading_logs', ['user_id' => $user->id, 'title' => 'Frankenstein']);
});

it('rejects a duplicate book', function () {
    $user = User::factory()->create();
    ReadingLog::factory()->for($user)->create(['work_key' => 'OL1W']);

    $this->actingAs($user)->post('/logs', logPayload())->assertSessionHasErrors('work_key');
});

it('validates input', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/logs', logPayload(['title' => '', 'status' => 'nope', 'rating' => 9]))
        ->assertSessionHasErrors(['title', 'status', 'rating']);
});

it('lists only the user\'s own entries', function () {
    $user = User::factory()->create();
    ReadingLog::factory()->for($user)->create();
    ReadingLog::factory()->create();

    $this->actingAs($user)->get('/logs')->assertInertia(
        fn (Assert $page) => $page->component('library/index')->has('logs.data', 1)
    );
});

it('updates own entry', function () {
    $user = User::factory()->create();
    $log = ReadingLog::factory()->for($user)->create();

    $this->actingAs($user)
        ->put("/logs/{$log->id}", ['status' => 'finished', 'rating' => 5, 'notes' => 'Great'])
        ->assertRedirect();

    expect($log->fresh())->status->toBe('finished')->rating->toBe(5)->notes->toBe('Great');
});

it('forbids updating another user\'s entry', function () {
    $log = ReadingLog::factory()->create();

    $this->actingAs(User::factory()->create())
        ->put("/logs/{$log->id}", ['status' => 'finished'])
        ->assertForbidden();
});

it('deletes own entry', function () {
    $user = User::factory()->create();
    $log = ReadingLog::factory()->for($user)->create();

    $this->actingAs($user)->delete("/logs/{$log->id}")->assertRedirect();

    $this->assertDatabaseMissing('reading_logs', ['id' => $log->id]);
});

it('forbids deleting another user\'s entry', function () {
    $log = ReadingLog::factory()->create();

    $this->actingAs(User::factory()->create())->delete("/logs/{$log->id}")->assertForbidden();

    $this->assertDatabaseHas('reading_logs', ['id' => $log->id]);
});
