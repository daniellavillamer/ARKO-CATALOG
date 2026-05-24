<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Item;
use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ItemController extends Controller
{
    public function index(Request $request)
    {
        $query = Item::with(['user', 'keywords']);

        if ($request->has('currentStatus')) {
            $query->where('currentStatus', $request->currentStatus);
        }

        if ($request->has('itemType')) {
            $query->where('itemType', $request->itemType);
        }

        if ($request->has('accessLevel')) {
            $query->where('accessLevel', $request->accessLevel);
        }

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('authorFirstName', 'like', "%{$search}%")
                  ->orWhere('authorLastName', 'like', "%{$search}%");
            });
        }

        $items = $query->orderBy('dateCreated', 'desc')->paginate($request->per_page ?? 15);
        return response()->json($items);
    }

    public function show($id)
    {
        $item = Item::with(['user', 'keywords', 'reviews', 'conditionReports'])->findOrFail($id);
        return response()->json($item);
    }

    public function store(Request $request)
    {
        $request->validate([
            'itemType' => 'required|in:Artifact,Document',
            'title' => 'required|string|max:100',
            'color' => 'nullable|string|max:50',
            'texture' => 'nullable|string|max:100',
            'height' => 'nullable|numeric',
            'width' => 'nullable|numeric',
            'length' => 'nullable|numeric',
            'acquisitionDate' => 'required|date',
            'acquisitionSource' => 'nullable|string',
            'authorFirstName' => 'nullable|string|max:50',
            'authorMiddleName' => 'nullable|string|max:50',
            'authorLastName' => 'nullable|string|max:50',
            'remarks' => 'nullable|string',
            'accessLevel' => 'required|in:Public,Member',
        ]);

        $item = Item::create([
            'userID' => $request->user()->userID,
            'itemType' => $request->itemType,
            'title' => $request->title,
            'color' => $request->color,
            'texture' => $request->texture,
            'height' => $request->height,
            'width' => $request->width,
            'length' => $request->length,
            'acquisitionDate' => $request->acquisitionDate,
            'acquisitionSource' => $request->acquisitionSource,
            'authorFirstName' => $request->authorFirstName,
            'authorMiddleName' => $request->authorMiddleName,
            'authorLastName' => $request->authorLastName,
            'remarks' => $request->remarks,
            'currentStatus' => 'Draft',
            'accessLevel' => $request->accessLevel,
        ]);

        return response()->json($item->load(['user', 'keywords']), 201);
    }

    public function update(Request $request, $id)
    {
        $item = Item::findOrFail($id);

        if (!in_array($item->currentStatus, ['Draft', 'Returned'])) {
            return response()->json(['message' => 'Item can only be edited in Draft or Returned status.'], 403);
        }

        $request->validate([
            'itemType' => 'sometimes|in:Artifact,Document',
            'title' => 'sometimes|string|max:100',
            'color' => 'nullable|string|max:50',
            'texture' => 'nullable|string|max:100',
            'height' => 'nullable|numeric',
            'width' => 'nullable|numeric',
            'length' => 'nullable|numeric',
            'acquisitionDate' => 'sometimes|date',
            'acquisitionSource' => 'nullable|string',
            'authorFirstName' => 'nullable|string|max:50',
            'authorMiddleName' => 'nullable|string|max:50',
            'authorLastName' => 'nullable|string|max:50',
            'remarks' => 'nullable|string',
            'accessLevel' => 'sometimes|in:Public,Member',
        ]);

        $item->update($request->all());

        return response()->json($item->load(['user', 'keywords']));
    }

    public function submit(Request $request, $id)
    {
        $item = Item::findOrFail($id);

        if (!in_array($item->currentStatus, ['Draft', 'Returned'])) {
            return response()->json(['message' => 'Only Draft or Returned items can be submitted.'], 403);
        }

        $item->currentStatus = 'Pending';
        $item->save();

        return response()->json($item);
    }

    public function archive(Request $request, $id)
    {
        $item = Item::findOrFail($id);

        if ($item->currentStatus !== 'Approved') {
            return response()->json(['message' => 'Only Approved items can be archived.'], 403);
        }

        $item->currentStatus = 'Archived';
        $item->save();

        return response()->json($item);
    }

    public function approve(Request $request, $id)
    {
        $item = Item::findOrFail($id);

        if ($item->currentStatus !== 'Pending') {
            return response()->json(['message' => 'Only Pending items can be approved.'], 403);
        }

        $item->currentStatus = 'Approved';
        $item->save();

        return response()->json($item->load(['user', 'keywords']));
    }

    public function reject(Request $request, $id)
    {
        $item = Item::findOrFail($id);

        if ($item->currentStatus !== 'Pending') {
            return response()->json(['message' => 'Only Pending items can be rejected.'], 403);
        }

        $request->validate([
            'notes' => 'required|string',
        ]);

        $item->currentStatus = 'Returned';
        $item->remarks = $request->notes;
        $item->save();

        return response()->json($item->load(['user', 'keywords']));
    }

    public function reviews($id)
    {
        $reviews = Review::with('user')->where('itemID', $id)->orderBy('reviewCycle', 'desc')->get();
        return response()->json($reviews);
    }
}
