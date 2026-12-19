<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('reading_logs', function (Blueprint $table) {
            $table->date('borrowed_at')->nullable();
            $table->date('due_at')->nullable();
            $table->string('return_to')->nullable();
            $table->date('returned_at')->nullable();
            $table->index(['user_id', 'due_at']);
        });
    }

    public function down(): void
    {
        Schema::table('reading_logs', function (Blueprint $table) {
            $table->dropIndex(['user_id', 'due_at']);
            $table->dropColumn(['borrowed_at', 'due_at', 'return_to', 'returned_at']);
        });
    }
};