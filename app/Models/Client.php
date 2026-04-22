<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Client extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'assigned_agent_id', 'first_name', 'last_name', 'email', 'phone',
        'country', 'city', 'date_of_birth', 'passport_number', 'passport_expiry',
        'nationality', 'status', 'source', 'tags', 'notes', 'last_contacted_at',
    ];

    protected $casts = [
        'tags'              => 'array',
        'date_of_birth'     => 'date',
        'last_contacted_at' => 'datetime',
    ];

    public function getFullNameAttribute(): string
    {
        return "{$this->first_name} {$this->last_name}";
    }

    public function assignedAgent(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_agent_id');
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }
}
