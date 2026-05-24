<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    use HasFactory;

    protected $table = 'reviews';
    protected $primaryKey = 'reviewID';
    public $incrementing = true;
    public $timestamps = false;
    protected $keyType = 'int';

    protected $fillable = [
        'itemID',
        'userID',
        'decision',
        'feedback',
        'reviewCycle',
    ];

    protected $casts = [
        'reviewedAt' => 'datetime',
    ];

    public function item()
    {
        return $this->belongsTo(Item::class, 'itemID', 'itemID');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'userID', 'userID');
    }
}
