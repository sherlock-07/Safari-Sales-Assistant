<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('vehicles', function (Blueprint $table) {
            $table->id();
            $table->string('registration', 20)->unique();
            $table->string('make', 60);
            $table->string('model', 60);
            $table->unsignedSmallInteger('year');
            $table->enum('type', ['4x4', 'minivan', 'bus', 'boat', 'aircraft', 'other'])->default('4x4');
            $table->unsignedTinyInteger('capacity');
            $table->string('color')->nullable();
            $table->string('photo')->nullable();
            $table->date('insurance_expiry')->nullable();
            $table->date('inspection_expiry')->nullable();
            $table->enum('status', ['active', 'maintenance', 'inactive'])->default('active');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('vehicles');
    }
};
