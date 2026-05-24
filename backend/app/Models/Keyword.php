<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Keyword extends Model
{
    use HasFactory;

    protected $table = 'keyword';
    protected $primaryKey = 'keywordID';
    public $incrementing = true;
    public $timestamps = false;
    protected $keyType = 'int';

    protected $fillable = [
        'keywordName',
    ];

    public function items()
    {
        return $this->belongsToMany(Item::class, 'item_keyword', 'keywordID', 'itemID');
    }
}
