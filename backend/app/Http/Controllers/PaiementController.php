<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Paiement;

class PaiementController extends Controller
{
    public function index()
    {
        $paiements = Paiement::all();
        return response()->json([
            'status'  => 'success',
            'data'    => $paiements
        ], 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id'     => 'string|min:5|max:255',
            'parking_id' => 'string|min:5|max:255',
            'montant'  => 'required|nemuric',
            'duree_heures'   => 'required|nemuric',
            'methode'     => 'required|in:carte,cash,virement',
            'statut'  => 'required|string|in:pending,paid,refunded',
            'reference' => 'required|string',
        ]);

        
        Paiement::create($validated);

        return response()->json([
            'status'  => 'success',
            'message' => 'paiement created successfully'
        ], 200);
    }

    public function show(string $id)
    {
        $paiement = Paiement::findOrFail($id);
        return response()->json([
            'status'  => 'success',
            'data'    => $paiement
        ], 200);
    }

    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'user_id'     => 'string|min:5|max:255',
            'parking_id' => 'string|min:5|max:255',
            'montant'  => 'required|nemuric',
            'duree_heures'   => 'required|nemuric',
            'methode'     => 'required|in:carte,cash,virement',
            'statut'  => 'required|string|in:pending,paid,refunded',
            'reference' => 'required|string',
        ]);

        $paiement = Paiement::findOrFail($id);
        $paiement->update($validated);

        return response()->json([
            'status'  => 'success',
            'message' => 'paiement updated successfully',
            'data'    => $paiement
        ], 200);
    }


}
