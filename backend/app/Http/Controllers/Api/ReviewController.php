<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Review;
use App\Models\Item;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'itemID' => 'required|integer|exists:items,itemID',
            'decision' => 'required|in:Approved,Rejected,Returned',
            'feedback' => 'nullable|string',
        ]);

        $item = Item::findOrFail($request->itemID);

        $lastCycle = Review::where('itemID', $request->itemID)->max('reviewCycle');
        $newCycle = $lastCycle ? $lastCycle + 1 : 1;

        $review = Review::create([
            'itemID' => $request->itemID,
            'userID' => $request->user()->userID,
            'decision' => $request->decision,
            'feedback' => $request->feedback,
            'reviewCycle' => $newCycle,
        ]);

        $item->currentStatus = $request->decision;
        $item->save();

        return response()->json($review->load('user'), 201);
    }

    public function show($itemId)
    {
        $reviews = Review::with('user')->where('itemID', $itemId)->orderBy('reviewCycle', 'desc')->get();
        return response()->json($reviews);
    }
}
