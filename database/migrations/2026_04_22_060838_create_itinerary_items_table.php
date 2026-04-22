<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('itinerary_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('itinerary_id')->constrained()->cascadeOnDelete();
            $table->time('start_time')->nullable();
            $table->string('title');
            $table->text('description')->nullable();
            $table->enum('activity_type', ['game_drive', 'transfer', 'meal', 'accommodation', 'activity', 'flight', 'other'])->default('activity');
            $table->integer('duration_minutes')->nullable();
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('itinerary_items');
    }
};
