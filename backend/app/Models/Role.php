<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class Role extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $table = 'roles';
    protected $primaryKey = 'roleID';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'roleName',
    ];

    protected $casts = [
        'roleName' => 'string',
    ];

    public function users()
    {
        return $this->hasMany(User::class, 'roleID', 'roleID');
    }
}
