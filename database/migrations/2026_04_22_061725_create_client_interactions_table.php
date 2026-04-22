<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('client_interactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('client_id')->constrained()->cascadeOnDelete();
            $table->foreignId('agent_id')->constrained('users')->cascadeOnDelete();
            $table->enum('interaction_type', ['call', 'email', 'meeting', 'whatsapp', 'sms', 'note'])->default('note');
            $table->string('subject')->nullable();
            $table->text('details')->nullable();
            $table->enum('outcome', ['positive', 'neutral', 'negative'])->nullable();
            $table->timestamp('interaction_date');
            $table->timestamp('follow_up_date')->nullable();
            $table->timestamps();

            $table->index(['client_id', 'interaction_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('client_interactions');
    }
};
