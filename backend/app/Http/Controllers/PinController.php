<?php

namespace App\Http\Controllers;

use App\Models\ParkingSession;
use Illuminate\Http\Request;

class PinController extends Controller
{
    public function check(Request $request)
    {
        $request->validate([
            'pin_code' => 'required|string'
        ]);

        $session = ParkingSession::where('pin_code', $request->pin_code)->first();

        if (!$session) {
            return response()->json([
                'status' => 'INVALID'
            ], 404);
        }

        return response()->json([
            'status' => 'OK'
        ]);
    }
}