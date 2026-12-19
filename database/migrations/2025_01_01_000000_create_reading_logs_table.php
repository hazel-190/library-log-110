<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reading_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();

            // Snapshot of the API data, so a log survives if the API changes or goes offline.
            $table->string('work_key');
            $table->string('title');
            $table->string('author')->nullable();
            $table->unsignedInteger('cover_id')->nullable();
            $table->unsignedSmallInteger('first_publish_year')->nullable();
            $table->string('chapter')->nullable();

            // User content.
            $table->string('status')->default('want');
            $table->unsignedTinyInteger('rating')->nullable();
            $table->text('notes')->nullable();

            $table->timestamps();

            $table->unique(['user_id', 'work_key']);
            $table->index(['user_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reading_logs');
    }
};
