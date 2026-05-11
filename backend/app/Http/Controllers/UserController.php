<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class UserController extends Controller
{
    public function index()
    {
        return response()->json([
            'status' => 'success',
            'data'   => User::all()
        ], 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'username' => 'required|string|max:255|min:5|unique:users,username',
            'name'     => 'required|string|max:255|min:5',
            'prenom'   => 'required|string|max:255|min:5',
            'email'    => 'required|email|max:255|unique:users,email',
            'password' => 'required|string|min:8',
            'role'     => 'required|in:admin,user',
            'is_admin' => 'required|boolean',
        ]);

        $user = User::create([
            ...$validated,
            'password' => bcrypt($validated['password']),
        ]);

        return response()->json([
            'status'  => 'success',
            'message' => 'User created successfully',
            'data'    => $user
        ], 201);
    }

    public function show(string $id)
    {
        return response()->json([
            'status' => 'success',
            'data'   => User::findOrFail($id)
        ], 200);
    }

    public function update(Request $request, string $id)
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'username' => 'required|string|max:255|min:5|unique:users,username,' . $id,
            'name'     => 'required|string|max:255|min:5',
            'prenom'   => 'required|string|max:255|min:5',
            'email'    => 'required|email|max:255|unique:users,email,' . $id,
            'password' => 'nullable|string|min:8',
            'role'     => 'required|in:admin,user',
            'is_admin' => 'required|boolean',
        ]);

        // ✅ Handle password safely
        if (isset($validated['password'])) {
            $validated['password'] = bcrypt($validated['password']);
        } else {
            unset($validated['password']);
        }

        $user->update($validated);

        return response()->json([
            'status'  => 'success',
            'message' => 'User updated successfully',
            'data'    => $user
        ], 200);
    }

    public function destroy(string $id)
    {
        User::findOrFail($id)->delete();

        return response()->json([
            'status'  => 'success',
            'message' => 'User deleted successfully',
        ], 200);
    }
}