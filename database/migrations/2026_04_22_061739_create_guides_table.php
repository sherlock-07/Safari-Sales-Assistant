<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('guides', function (Blueprint $table) {
            $table->id();
            $table->string('first_name', 80);
            $table->string('last_name', 80);
            $table->string('phone', 30)->unique();
            $table->string('email')->nullable();
            $table->json('languages')->nullable(); // ['en', 'sw', 'fr']
            $table->json('specializations')->nullable(); // ['birding', 'photography', 'walking']
            $table->string('license_number', 50)->nullable();
            $table->date('license_expiry')->nullable();
            $table->string('profile_photo')->nullable();
            $table->text('bio')->nullable();
            $table->decimal('daily_rate_usd', 8, 2)->nullable();
            $table->enum('availability_status', ['available', 'on_safari', 'leave', 'inactive'])->default('available');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('guides');
    }
};
