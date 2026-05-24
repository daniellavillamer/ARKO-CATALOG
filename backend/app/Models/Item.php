<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Item extends Model
{
    use HasFactory;

    protected $table = 'items';
    protected $primaryKey = 'itemID';
    public $incrementing = true;
    public $timestamps = false;
    protected $keyType = 'int';

    protected $fillable = [
        'userID',
        'itemType',
        'title',
        'color',
        'texture',
        'height',
        'width',
        'length',
        'acquisitionDate',
        'acquisitionSource',
        'authorFirstName',
        'authorMiddleName',
        'authorLastName',
        'remarks',
        'currentStatus',
        'accessLevel',
    ];

    protected $casts = [
        'acquisitionDate' => 'datetime',
        'dateCreated' => 'datetime',
        'height' => 'decimal:2',
        'width' => 'decimal:2',
        'length' => 'decimal:2',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'userID', 'userID');
    }

    public function reviews()
    {
        return $this->hasMany(Review::class, 'itemID', 'itemID');
    }

    public function conditionReports()
    {
        return $this->hasMany(ConditionReport::class, 'itemID', 'itemID');
    }

    public function collections()
    {
        return $this->belongsToMany(Collection::class, 'collection_item', 'itemID', 'collectionID');
    }

    public function keywords()
    {
        return $this->belongsToMany(Keyword::class, 'item_keyword', 'itemID', 'keywordID');
    }
}
