<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ParkingPlaceUpdated implements ShouldBroadcastNow
{
    public $place;

    public function __construct($place)
    {
        $this->place = $place;
    }

    public function broadcastOn()
    {
        return new Channel('parking.place.' . $this->place->id);
    }
}