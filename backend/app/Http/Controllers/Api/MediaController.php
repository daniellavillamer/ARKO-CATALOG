<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class MediaController extends Controller
{
    public function upload(Request $request)
    {
        $request->validate([
            'file' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'itemID' => 'nullable|integer|exists:items,itemID',
        ]);

        $path = $request->file('file')->store('public/media');
        $url = Storage::url($path);

        return response()->json([
            'url' => $url,
            'path' => $path,
        ], 201);
    }

    public function show($itemId)
    {
        $files = Storage::files("public/media/{$itemId}");
        $media = collect($files)->map(function ($file) {
            return [
                'url' => Storage::url($file),
                'path' => $file,
                'name' => basename($file),
            ];
        });

        return response()->json($media);
    }
}
