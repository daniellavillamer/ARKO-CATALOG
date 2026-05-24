<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Item;
use App\Models\Collection;
use Illuminate\Http\Request;

class PortalController extends Controller
{
    public function items(Request $request)
    {
        $query = Item::with(['user', 'keywords'])
            ->where('currentStatus', 'Approved')
            ->where('accessLevel', 'Public');

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('authorFirstName', 'like', "%{$search}%")
                  ->orWhere('authorLastName', 'like', "%{$search}%");
            });
        }

        if ($request->has('itemType')) {
            $query->where('itemType', $request->itemType);
        }

        $items = $query->paginate(20);
        return response()->json($items);
    }

    public function item($id)
    {
        $item = Item::with(['user', 'keywords'])
            ->where('currentStatus', 'Approved')
            ->where('accessLevel', 'Public')
            ->findOrFail($id);

        return response()->json($item);
    }

    public function collections(Request $request)
    {
        $collections = Collection::with(['user', 'items' => function ($q) {
            $q->where('currentStatus', 'Approved')->where('accessLevel', 'Public');
        }])
        ->where('status', 'Published')
        ->paginate(20);

        return response()->json($collections);
    }
}
