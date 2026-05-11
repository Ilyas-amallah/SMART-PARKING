<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('parking_sessions', function (Blueprint $table) {
            $table->id();

            $table->foreignId('parking_id')->constrained()->cascadeOnDelete();

            $table->string('pin_code')->unique();

            $table->timestamp('reserved_at');      
            $table->timestamp('entry_time')->nullable(); 
            $table->timestamp('exit_time')->nullable();

            $table->decimal('total_price', 8, 2)->nullable();

            $table->enum('status', ['reserved', 'active', 'completed'])
                ->default('reserved');

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('parking_sessions');
    }
};
