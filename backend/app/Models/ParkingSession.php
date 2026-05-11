<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ParkingSession extends Model
{
    protected $fillable = [
        'parking_id',
        'user_id',
        'pin_code',
        'entry_time',
        'exit_time',
        'duration_minutes',
        'status',
        'rate_per_hour',
        'total_price',
    ];

    protected $casts = [
        'entry_time' => 'datetime',
        'exit_time' => 'datetime',
        'rate_per_hour' => 'decimal:2',
        'total_price' => 'decimal:2',
    ];

    /*
    |----------------------------------------------------
    | Relationships
    |----------------------------------------------------
    */

    public function parking()
    {
        return $this->belongsTo(Parking::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /*
    |----------------------------------------------------
    | Helper Methods
    |----------------------------------------------------
    */

    public function isActive()
    {
        return $this->status === 'active';
    }

    public function isCompleted()
    {
        return $this->status === 'completed';
    }

    /*
    |----------------------------------------------------
    | Auto PIN generation (optional but useful)
    |----------------------------------------------------
    */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($session) {

            if (!$session->pin_code) {
                do {
                    $pin = random_int(100000, 999999);
                } while (
                    self::where('parking_id', $session->parking_id)
                        ->where('pin_code', $pin)
                        ->exists()
                );

                $session->pin_code = $pin;
            }
        });
    }
}