<?php

namespace App\Http\Controllers;

use App\Models\Author;
use Illuminate\Http\Request;

class AuthorController extends Controller
{
    // Menampilkan semua author
    public function index()
    {
        return response()->json(Author::all(), 200);
    }

    // Menambahkan author
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
        ]);

        $author = Author::create($request->all());

        return response()->json($author, 201);
    }

    // Menampilkan author berdasarkan ID
    public function show($id)
    {
        $author = Author::findOrFail($id);

        return response()->json($author, 200);
    }

    // Mengubah data author
    public function update(Request $request, $id)
    {
        $author = Author::findOrFail($id);

        $request->validate([
            'name' => 'required|string',
        ]);

        $author->update($request->all());

        return response()->json($author, 200);
    }

    // Menghapus author
    public function destroy($id)
    {
        Author::destroy($id);

        return response()->json(null, 204);
    }
}