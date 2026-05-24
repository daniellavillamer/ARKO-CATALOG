<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $table = 'users';
    protected $primaryKey = 'userID';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'roleID',
        'username',
        'email',
        'password',
        'firstName',
        'lastName',
        'activeStatus',
    ];

    protected $hidden = [
        'password',
    ];

    protected $casts = [
        'activeStatus' => 'boolean',
    ];

    public function role()
    {
        return $this->belongsTo(Role::class, 'roleID', 'roleID');
    }

    public function items()
    {
        return $this->hasMany(Item::class, 'userID', 'userID');
    }

    public function reviews()
    {
        return $this->hasMany(Review::class, 'userID', 'userID');
    }

    public function conditionReports()
    {
        return $this->hasMany(ConditionReport::class, 'userID', 'userID');
    }

    public function collections()
    {
        return $this->hasMany(Collection::class, 'userID', 'userID');
    }

    public function getRoleNameAttribute()
    {
        return $this->role->roleName;
    }
}
