<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Collection;
use App\Models\CollectionItem;
use Illuminate\Http\Request;

class CollectionController extends Controller
{
    public function index(Request $request)
    {
        $query = Collection::with(['user', 'items']);

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        $collections = $query->orderBy('establishedDate', 'desc')->paginate($request->per_page ?? 15);
        return response()->json($collections);
    }

    public function show($id)
    {
        $collection = Collection::with(['user', 'items.keywords', 'items.user'])->findOrFail($id);
        return response()->json($collection);
    }

    public function store(Request $request)
    {
        $request->validate([
            'collectionName' => 'required|string|max:100',
            'type' => 'required|in:Thematic,Educational,Featured,Archival',
            'description' => 'nullable|string',
            'notes' => 'nullable|string',
            'establishedDate' => 'required|date',
        ]);

        $collection = Collection::create([
            'userID' => $request->user()->userID,
            'collectionName' => $request->collectionName,
            'type' => $request->type,
            'description' => $request->description,
            'notes' => $request->notes,
            'establishedDate' => $request->establishedDate,
            'status' => 'Pending',
        ]);

        return response()->json($collection->load('user'), 201);
    }

    public function update(Request $request, $id)
    {
        $collection = Collection::findOrFail($id);

        $request->validate([
            'collectionName' => 'sometimes|string|max:100',
            'type' => 'sometimes|in:Thematic,Educational,Featured,Archival',
            'description' => 'nullable|string',
            'notes' => 'nullable|string',
            'establishedDate' => 'sometimes|date',
        ]);

        $collection->update($request->all());

        return response()->json($collection->load('user'));
    }

    public function submit(Request $request, $id)
    {
        $collection = Collection::findOrFail($id);
        $collection->status = 'Pending';
        $collection->save();

        return response()->json($collection);
    }

    public function archive(Request $request, $id)
    {
        $collection = Collection::findOrFail($id);
        $collection->status = 'Archived';
        $collection->save();

        return response()->json($collection);
    }

    public function approve(Request $request, $id)
    {
        $collection = Collection::findOrFail($id);
        $collection->status = 'Approved';
        $collection->save();

        return response()->json($collection);
    }

    public function publish(Request $request, $id)
    {
        $collection = Collection::findOrFail($id);
        $collection->status = 'Published';
        $collection->save();

        return response()->json($collection);
    }

    public function reject(Request $request, $id)
    {
        $collection = Collection::findOrFail($id);

        if ($collection->status !== 'Pending') {
            return response()->json(['message' => 'Only Pending collections can be rejected.'], 403);
        }

        $request->validate([
            'notes' => 'required|string',
        ]);

        $collection->status = 'Rejected';
        $collection->notes = $request->notes;
        $collection->save();

        return response()->json($collection->load('user'));
    }

    public function addItems(Request $request, $id)
    {
        $request->validate([
            'itemIDs' => 'required|array',
            'itemIDs.*' => 'integer|exists:items,itemID',
        ]);

        $collection = Collection::findOrFail($id);
        $added = [];

        foreach ($request->itemIDs as $itemID) {
            $exists = CollectionItem::where('collectionID', $id)
                ->where('itemID', $itemID)
                ->exists();

            if (!$exists) {
                CollectionItem::create([
                    'collectionID' => $id,
                    'itemID' => $itemID,
                ]);
                $added[] = $itemID;
            }
        }

        return response()->json([
            'message' => 'Items added to collection.',
            'added' => $added,
            'collection' => $collection->load('items'),
        ]);
    }

    public function removeItem(Request $request, $id, $itemId)
    {
        CollectionItem::where('collectionID', $id)
            ->where('itemID', $itemId)
            ->delete();

        return response()->json(['message' => 'Item removed from collection.']);
    }
}
