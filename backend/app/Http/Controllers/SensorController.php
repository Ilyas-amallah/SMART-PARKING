<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ParkingPlace;
use Illuminate\Support\Facades\Log;
class SensorController extends Controller
{
    
    public function updateStatus(Request $request)
    {
        $request->validate([
            'status' => 'required|string',
            'parking_id' => 'required|integer|exists:parkings,id', 
        ]);
        $status = $request->input('status');
        $parkingLotId = $request->input('parking_id');

        if ($status === 'ENTER') {
            $parking = ParkingPlace::where('parking_id', $parkingLotId)
                                   ->where('status', 'free')
                                   ->orderBy('id', 'asc')
                                   ->first();

            if (!$parking) {
                return response()->json(['message' => 'No free parking spots available in this lot'], 400);
            }

            $parking->occupy(); 

        } else { 
            $parking = ParkingPlace::where('parking_id', $parkingLotId)
                                   ->where('status', 'occupied')
                                   ->orderBy('id', 'asc')
                                   ->first();

            if (!$parking) {
                return response()->json(['message' => 'No occupied parking spots found in this lot'], 400);
            }

            $parking->free(); 
        }

        return response()->json([
            'message' => 'Parking updated successfully',
            'id' => $parking->id,
            'status' => $parking->status,
        ]);
    }
}