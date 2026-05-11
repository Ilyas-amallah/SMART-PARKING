<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ParkingPlace;

class ParkingPlaceController extends Controller
{
    public function index()
    {
        $parkingPlaces = ParkingPlace::all();
        return response()->json([
            'status'  => 'success',
            'data'    => $parkingPlaces
        ], 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'number' => 'required|integer|unique:parking_place,number',
            'status' => 'required|in:occupied,free',
        ]);

        ParkingPlace::create($validated);

        return response()->json([
            'status'  => 'success',
            'message' => 'Parking place created successfully'
        ], 200);
    }

    public function show(string $id)
    {
        $parkingPlace = ParkingPlace::findOrFail($id);
        return response()->json([
            'status'  => 'success',
            'data'    => $parkingPlace
        ], 200);
    }

    

    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'number' => 'required|integer|unique:parking_place,number,' . $id,
            'status' => 'required|in:occupied,free',
        ]);

        $parkingPlace = ParkingPlace::findOrFail($id);
        $parkingPlace->update($validated);

        return response()->json([
            'status'  => 'success',
            'message' => 'Parking place updated successfully',
            'data'    => $parkingPlace
        ], 200);
    }

    public function destroy(string $id)
    {
        ParkingPlace::findOrFail($id)->delete();

        return response()->json([
            'status'  => 'success',
            'message' => 'Parking place deleted successfully',
        ], 200);
    }
}