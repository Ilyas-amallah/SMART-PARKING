<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('parking_sessions', function (Blueprint $table) {
            $table->id();

            $table->foreignId('parking_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            $table->string('pin_code');
            $table->unique(['parking_id', 'pin_code']);

            $table->timestamp('entry_time')->nullable();
            $table->timestamp('exit_time')->nullable();

            $table->integer('duration_minutes')->nullable();

            $table->enum('status', [
                'pending',
                'active',
                'ready_to_exit',
                'completed'
            ])->default('pending');

            $table->decimal('rate_per_hour', 8, 2)->default(0);
            $table->decimal('total_price', 8, 2)->nullable();

            $table->timestamps();

            $table->index(['parking_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('parking_sessions');
    }
};