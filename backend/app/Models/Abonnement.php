<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use app\Models\User;
use app\Models\Parking;

class Abonnement extends Model
{
    protected $fillable = ['user_id','parking_id','type','date_debut','date_fin','prix','status'];
    
    public function user(){
        return $this->belongsTo(User::class);
    }
    public function parking(){
        return $this->belongsTo(Parking::class);
    }
}
