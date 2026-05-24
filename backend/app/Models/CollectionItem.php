<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CollectionItem extends Model
{
    use HasFactory;

    protected $table = 'collection_item';
    public $incrementing = false;
    public $timestamps = false;

    protected $fillable = [
        'collectionID',
        'itemID',
        'dateAdded',
    ];

    protected $casts = [
        'dateAdded' => 'datetime',
    ];

    public function collection()
    {
        return $this->belongsTo(Collection::class, 'collectionID', 'collectionID');
    }

    public function item()
    {
        return $this->belongsTo(Item::class, 'itemID', 'itemID');
    }
}
