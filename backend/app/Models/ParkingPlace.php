<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Parking;
use App\Events\ParkingPlaceUpdated;
class ParkingPlace extends Model
{
    protected $table = 'parking_places';

    protected $fillable = ['parking_id', 'number', 'status'];

    protected $attributes = [
        'status' => 'free',
    ];

    protected $casts = [
        'number' => 'integer',
    ];

    public function parking()
    {
        return $this->belongsTo(Parking::class);
    }

    public static function generateForParking(Parking $parking): void
    {
        $places = [];
        for ($i = 1; $i <= $parking->capacity; $i++) {
            $places[] = [
                'number'     => $i,
                'status'     => 'free',
                'parking_id' => $parking->id,
                'created_at' => now(),
            ];
        }
        self::insert($places);
    }

    public static function syncForParking(Parking $parking): void
    {
        $oldCapacity = $parking->getOriginal('capacity');
        $newCapacity = $parking->capacity;

        if ($newCapacity > $oldCapacity) {
            $places = [];
            for ($i = $oldCapacity + 1; $i <= $newCapacity; $i++) {
                $places[] = [
                    'number'     => $i,
                    'status'     => 'free',
                    'parking_id' => $parking->id,
                    'created_at' => now(),
                ];
            }
            self::insert($places);

        } elseif ($newCapacity < $oldCapacity) {
            $parking->parkingPlaces()
                    ->where('status', 'free')
                    ->where('number', '>', $newCapacity)
                    ->delete();
        }
    }

    public function isOccupied(): bool { return $this->status === 'occupied'; }
    public function isFree(): bool     { return $this->status === 'free'; }
    public function occupy(): void
    {
        if ($this->status === 'occupied') return; 

        $this->update(['status' => 'occupied']);

        event(new ParkingPlaceUpdated($this));

        \Log::info('ParkingPlaceUpdated', [
            'id' => $this->id,
            'status' => $this->status
        ]);
    }

    public function free(): void
    {
        if ($this->status === 'free') return; 

        $this->update(['status' => 'free']);

        event(new ParkingPlaceUpdated($this));

        \Log::info('ParkingPlaceUpdated', [
            'id' => $this->id,
            'status' => $this->status
        ]);
    }
}