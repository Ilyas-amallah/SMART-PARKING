<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use app\Models\User;
use app\Models\Parking;

class Paiement extends Model
{
    protected $fillable = ['user_id','parking_id','montant','duree_heures','methode','status','reference'];

    public function user(){
        return $this->belongsTo(User::class);
    }
    public function parking(){
        return $this->belongsTo(Parking::class);
    }
}
