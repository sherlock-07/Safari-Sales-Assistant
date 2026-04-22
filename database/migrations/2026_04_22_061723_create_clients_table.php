<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('clients', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assigned_agent_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('first_name', 80);
            $table->string('last_name', 80);
            $table->string('email')->unique()->nullable();
            $table->string('phone', 30)->nullable();
            $table->string('country', 80)->nullable();
            $table->string('city', 80)->nullable();
            $table->date('date_of_birth')->nullable();
            $table->string('passport_number', 30)->nullable();
            $table->string('passport_expiry')->nullable();
            $table->string('nationality', 80)->nullable();
            $table->enum('status', ['new', 'active', 'warm', 'cold', 'converted', 'lost'])->default('new');
            $table->enum('source', ['website', 'referral', 'social', 'email', 'phone', 'walk_in', 'other'])->default('other');
            $table->json('tags')->nullable();
            $table->text('notes')->nullable();
            $table->timestamp('last_contacted_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'assigned_agent_id']);
            $table->index('country');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('clients');
    }
};
