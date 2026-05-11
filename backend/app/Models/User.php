<?php

namespace App\Models;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Model;
use app\Models\Abonnement;
use app\Models\Paiment;

use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;
    protected $fillable = ['username','name','prenom','email','password','role','is_admin'];

    public function abonnement(){
        return $this->hasOne(Abonnement::class);
    }
    public function Paiments(){
        return $this->hasMany(Paiment::class);
    }
    
}
