<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Destination extends Model
{
    use SoftDeletes;

    protected $fillable = ['name', 'country', 'description', 'status', 'meta_tags'];

    protected $casts = [
        'meta_tags' => 'array',
    ];

    public function packages(): HasMany
    {
        return $this->hasMany(DestinationPackage::class);
    }
}
