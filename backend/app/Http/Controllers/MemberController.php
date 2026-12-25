<?php

namespace App\Http\Controllers;

use App\Models\Member;
use Illuminate\Http\Request;

class MemberController extends Controller
{
    // Menampilkan semua anggota
    public function index()
    {
        return response()->json(Member::all(), 200);
    }

    // Menambahkan anggota
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:members,email',
            'phone' => 'required|string',
        ]);

        $member = Member::create($validated);

        return response()->json($member, 201);
    }

    // Menampilkan anggota berdasarkan ID
    public function show($id)
    {
        $member = Member::findOrFail($id);

        return response()->json($member, 200);
    }

    // Mengubah data anggota
    public function update(Request $request, $id)
    {
        $member = Member::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:members,email,' . $member->id,
            'phone' => 'required|string',
        ]);

        $member->update($validated);

        return response()->json($member, 200);
    }

    // Menghapus anggota
    public function destroy($id)
    {
        $member = Member::findOrFail($id);
        $member->delete();

        return response()->json(null, 204);
    }
}