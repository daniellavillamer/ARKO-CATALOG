<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ConditionReport extends Model
{
    use HasFactory;

    protected $table = 'condition_reports';
    protected $primaryKey = 'conditionID';
    public $incrementing = true;
    public $timestamps = false;
    protected $keyType = 'int';

    protected $fillable = [
        'itemID',
        'userID',
        'status',
        'notes',
        'observedDamages',
        'observedDamagesNotes',
        'previousRepairs',
        'imageUrl',
    ];

    protected $casts = [
        'reportDate' => 'datetime',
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
