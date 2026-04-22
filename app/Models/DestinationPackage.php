<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DestinationPackage extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'destination_id', 'name', 'description', 'duration_days', 'duration_nights',
        'base_price_usd', 'price_per_child_usd', 'max_group_size',
        'inclusions', 'exclusions', 'highlights', 'difficulty_level', 'status'
    ];

    protected $casts = [
        'inclusions' => 'array',
        'exclusions' => 'array',
        'highlights' => 'array',
    ];

    public function destination(): BelongsTo
    {
        return $this->belongsTo(Destination::class);
    }
}
