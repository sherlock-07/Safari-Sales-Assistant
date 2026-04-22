<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Quotation extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'client_id', 'reference_number', 'valid_until', 'status', 'total_amount', 'notes'
    ];

    public function client(): BelongsTo
    {
        return $this->belongsTo(Client::class);
    }
}
