<?php

namespace App\Http\Controllers;

use App\Models\ParkingSession;
use Illuminate\Http\Request;
use Carbon\Carbon;

class ParkingSessionController extends Controller
{
    /*
    |--------------------------------------------------
    | Get all sessions
    |--------------------------------------------------
    */
    public function index(Request $request)
    {
        $userId = $request->query('user_id');

        return ParkingSession::where('user_id', $userId)
            ->latest()
            ->get();
    }

    /*
    |--------------------------------------------------
    | Create new parking session
    |--------------------------------------------------
    */
    public function store(Request $request)
    {
        $request->validate([
            'parking_id' => 'required|exists:parkings,id',
            'user_id' => 'required|exists:users,id',
            'rate_per_hour' => 'required|numeric|min:0',
        ]);

        $session = ParkingSession::create([
            'parking_id' => $request->parking_id,
            'user_id' => $request->user_id,
            'rate_per_hour' => $request->rate_per_hour,
            'status' => 'pending',
        ]);

        return response()->json($session, 201);
    }

    /*
    |--------------------------------------------------
    | Start session (car enters)
    |--------------------------------------------------
    */
    public function start($pin)
    {
        $session = ParkingSession::where('pin_code', $pin)
            ->where('status', 'pending')
            ->firstOrFail();

        $session->update([
            'entry_time' => now(),
            'status' => 'active',
        ]);

        return response()->json([
            'message' => 'Session started',
            'session' => $session
        ]);
    }

    /*
    |--------------------------------------------------
    | Prepare exit (optional step)
    |--------------------------------------------------
    */
    public function readyToExit($pin)
    {
        $session = ParkingSession::where('pin_code', $pin)
            ->where('status', 'active')
            ->firstOrFail();

        $session->update([
            'status' => 'ready_to_exit',
        ]);

        return response()->json($session);
    }

    /*
    |--------------------------------------------------
    | End session (car leaves)
    |--------------------------------------------------
    */
    public function end($pin)
    {
        $session = ParkingSession::where('pin_code', $pin)
            ->whereIn('status', ['active', 'ready_to_exit'])
            ->firstOrFail();

        $exitTime = now();
        $entryTime = $session->entry_time;

        // Calculate duration in minutes
        $duration = $entryTime
            ? Carbon::parse($entryTime)->diffInMinutes($exitTime)
            : 0;

        // Calculate price
        $hours = $duration / 60;
        $total = $hours * $session->rate_per_hour;

        $session->update([
            'exit_time' => $exitTime,
            'duration_minutes' => $duration,
            'total_price' => round($total, 2),
            'status' => 'completed',
        ]);

        return response()->json([
            'message' => 'Session completed',
            'session' => $session
        ]);
    }

    /*
    |--------------------------------------------------
    | Show one session
    |--------------------------------------------------
    */
    public function show($id)
    {
        return ParkingSession::with(['user', 'parking'])->findOrFail($id);
    }

    /*
    |--------------------------------------------------
    | Delete session
    |--------------------------------------------------
    */
    public function destroy($id)
    {
        $session = ParkingSession::findOrFail($id);
        $session->delete();

        return response()->json(['message' => 'Deleted']);
    }
}