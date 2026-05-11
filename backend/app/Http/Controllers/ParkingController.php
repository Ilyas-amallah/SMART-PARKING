<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Parking;

class ParkingController extends Controller
{
    public function index()
    {
        $parkings = Parking::all();
        return response()->json([
            'status'  => 'success',
            'data'    => $parkings
        ], 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'     => 'required|string|min:5|max:255',
            'location' => 'required|string|min:5|max:255',
            'adresse'  => 'required|string|max:255',
            'street'   => 'required|string|max:255',
            'city'     => 'required|string|max:255',
            'country'  => 'required|string|max:255',
            'capacity' => 'required|integer|min:1',
            'tarif'    => 'required|numeric|min:0',
        ]);

        
        Parking::create($validated);

        return response()->json([
            'status'  => 'success',
            'message' => 'parking created successfully'
        ], 200);
    }

    public function show(string $id)
    {
        $parking = Parking::findOrFail($id);
        return response()->json([
            'status'  => 'success',
            'data'    => $parking
        ], 200);
    }

    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'name'     => 'required|string|min:5|max:255',
            'location' => 'required|string|min:5|max:255',
            'adresse'  => 'required|string|max:255',
            'street'   => 'required|string|max:255',
            'city'     => 'required|string|max:255',
            'country'  => 'required|string|max:255',
            'capacity' => 'required|integer|min:1',
            'tarif'    => 'required|numeric|min:0',
        ]);

        $parking = Parking::findOrFail($id);
        $parking->update($validated);

        return response()->json([
            'status'  => 'success',
            'message' => 'Parking updated successfully',
            'data'    => $parking
        ], 200);
    }

    public function destroy(string $id)
    {
        Parking::findOrFail($id)->delete();
        return response()->json([
            'status'  => 'success',
            'message' => 'Parking deleted successfully',
        ], 200);
    }
}