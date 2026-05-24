<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Collection extends Model
{
    use HasFactory;

    protected $table = 'collections';
    protected $primaryKey = 'collectionID';
    public $incrementing = true;
    public $timestamps = false;
    protected $keyType = 'int';

    protected $fillable = [
        'userID',
        'establishedDate',
        'collectionName',
        'type',
        'description',
        'notes',
        'status',
    ];

    protected $casts = [
        'establishedDate' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'userID', 'userID');
    }

    public function items()
    {
        return $this->belongsToMany(Item::class, 'collection_item', 'collectionID', 'itemID')->withPivot('dateAdded');
    }
}
