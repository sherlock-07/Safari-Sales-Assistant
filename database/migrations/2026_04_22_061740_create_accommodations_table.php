<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('accommodations', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('location');
            $table->string('country', 80)->nullable();
            $table->string('region', 80)->nullable();
            $table->decimal('lat', 10, 7)->nullable();
            $table->decimal('lng', 10, 7)->nullable();
            $table->enum('type', ['tented_camp', 'lodge', 'hotel', 'mobile_camp', 'budget_camp', 'luxury_villa', 'bandas', 'other'])->default('lodge');
            $table->unsignedTinyInteger('star_rating')->nullable(); // 1-5
            $table->decimal('price_per_night_usd', 10, 2)->nullable();
            $table->json('amenities')->nullable();
            $table->string('website')->nullable();
            $table->string('contact_email')->nullable();
            $table->string('contact_phone', 30)->nullable();
            $table->string('cover_image')->nullable();
            $table->enum('status', ['active', 'inactive'])->default('active');
            $table->timestamps();
            $table->softDeletes();

            $table->index(['type', 'status']);
            $table->index(['country', 'region']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('accommodations');
    }
};
