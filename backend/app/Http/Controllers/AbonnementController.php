<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Abonnement;


class AbonnementController extends Controller
{
    
    public function index()
    {
        $abonnements = Abonnement::all();
        return response()->json([
            'status'  => 'success',
            'data'    => $abonnements
        ], 200);
    }

    
    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id'     => 'required|string|exists:users,id',
            'parking_id' => 'required|string|exists:parkings,id',
            'type'  => 'required|string|in:mensuel,hebdomadaire,annuel',
            'date_debut'   => 'required|date',
            'date_fin'     => 'required|date',
            'prix'  => 'required|nemuric',
            'statut' => 'required|in:active,expired,suspended'
        ]);

        
        Abonnement::create($validated);

        return response()->json([
            'status'  => 'success',
            'message' => 'Abonnement created successfully'
        ], 200);
    }

    
    public function show(string $id)
    {
        $abonnement = Abonnement::findOrFail($id);
        return response()->json([
            'status'  => 'success',
            'data'    => $parking
        ], 200);
    }

    

    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'user_id'     => 'required|string|exists:users,id',
            'parking_id' => 'required|string|exists:parkings,id',
            'type'  => 'required|string|in:mensuel,hebdomadaire,annuel',
            'date_debut'   => 'required|date',
            'date_fin'     => 'required|date',
            'prix'  => 'required|nemuric',
            'statut' => 'required|in:active,expired,suspended'
        ]);

        $abonnement = Abonnement::findOrFail($id);
        $abonnement->update($validated);

        return response()->json([
            'status'  => 'success',
            'message' => 'abonnement updated successfully',
            'data'    => $abonnement
        ], 200);
    }

    public function destroy(string $id)
    {
        Abonnement::findOrFail($id)->delete();
        return response()->json([
            'status'  => 'success',
            'message' => 'Abonnement deleted successfully',
        ], 200);
    }
}
