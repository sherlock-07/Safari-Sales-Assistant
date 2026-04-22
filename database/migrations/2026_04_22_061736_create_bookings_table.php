<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('reference')->unique(); // BK-2026-00001
            $table->foreignId('client_id')->constrained()->cascadeOnDelete();
            $table->foreignId('quotation_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('agent_id')->constrained('users');
            $table->foreignId('package_id')->nullable()->constrained('destination_packages')->nullOnDelete();
            $table->date('departure_date');
            $table->date('return_date');
            $table->unsignedTinyInteger('adults')->default(2);
            $table->unsignedTinyInteger('children')->default(0);
            $table->string('currency', 3)->default('USD');
            $table->decimal('total_price', 14, 2);
            $table->decimal('amount_paid', 14, 2)->default(0);
            $table->decimal('balance_due', 14, 2)->storedAs('total_price - amount_paid');
            $table->enum('status', ['draft', 'confirmed', 'on_safari', 'completed', 'cancelled', 'refunded'])->default('draft');
            $table->enum('payment_status', ['unpaid', 'deposit_paid', 'partially_paid', 'fully_paid', 'refunded'])->default('unpaid');
            $table->text('special_requests')->nullable();
            $table->text('internal_notes')->nullable();
            $table->boolean('synced')->default(true);
            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'departure_date']);
            $table->index(['agent_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
