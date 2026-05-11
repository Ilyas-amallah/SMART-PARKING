<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\ParkingPlace;
use App\Models\Abonnement;
use App\Models\Payment;
use Illuminate\Support\Str;

class Parking extends Model
{
    protected $fillable = [
        'name', 'slug', 'location', 'adresse',
        'street', 'city', 'country', 'capacity', 'tarif'
    ];

    protected $casts = [
        'capacity' => 'integer',
        'tarif'    => 'float',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($parking) {
            $parking->slug = self::generateUniqueSlug($parking->name);
        });

        static::created(function ($parking) {
            ParkingPlace::generateForParking($parking);
        });

        static::updating(function ($parking) {
            if ($parking->isDirty('name')) {
                $parking->slug = self::generateUniqueSlug($parking->name);
            }
        });

        static::updated(function ($parking) {
            if ($parking->isDirty('capacity')) {
                ParkingPlace::syncForParking($parking);
            }
        });
    }

    private static function generateUniqueSlug(string $name): string
    {
        $slug  = Str::slug($name);
        $count = 1;
        while (static::where('slug', $slug)->exists()) {
            $slug = Str::slug($name) . '-' . $count++;
        }
        return $slug;
    }

    public function parkingPlaces()
    {
        return $this->hasMany(ParkingPlace::class);
    }

    public function abonnement()
    {
        return $this->hasOne(Abonnement::class);
    }

    public function payments()
    {
        return $this->hasMany(Payment::class);
    }
}