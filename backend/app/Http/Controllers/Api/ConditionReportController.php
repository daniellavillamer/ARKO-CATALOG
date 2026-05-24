<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ConditionReport;
use Illuminate\Http\Request;

class ConditionReportController extends Controller
{
    public function index(Request $request)
    {
        $query = ConditionReport::with(['item', 'user']);

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('itemID')) {
            $query->where('itemID', $request->itemID);
        }

        $reports = $query->orderBy('reportDate', 'desc')->paginate($request->per_page ?? 15);
        return response()->json($reports);
    }

    public function show($id)
    {
        $report = ConditionReport::with(['item', 'user'])->findOrFail($id);
        return response()->json($report);
    }

    public function store(Request $request)
    {
        $request->validate([
            'itemID' => 'required|integer|exists:items,itemID',
            'notes' => 'nullable|string',
            'observedDamages' => 'required|in:Crack,Discoloration,Mold,Scratch,Tear,Other',
            'observedDamagesNotes' => 'required_if:observedDamages,Other|nullable|string',
            'previousRepairs' => 'nullable|string',
            'imageUrl' => 'nullable|string|max:255',
        ]);

        $report = ConditionReport::create([
            'itemID' => $request->itemID,
            'userID' => $request->user()->userID,
            'status' => 'Pending',
            'notes' => $request->notes,
            'observedDamages' => $request->observedDamages,
            'observedDamagesNotes' => $request->observedDamagesNotes,
            'previousRepairs' => $request->previousRepairs,
            'imageUrl' => $request->imageUrl,
        ]);

        return response()->json($report->load(['item', 'user']), 201);
    }

    public function update(Request $request, $id)
    {
        $report = ConditionReport::findOrFail($id);

        if (!in_array($report->status, ['Pending', 'Returned'])) {
            return response()->json(['message' => 'Report can only be edited in Pending or Returned status.'], 403);
        }

        $request->validate([
            'notes' => 'nullable|string',
            'observedDamages' => 'sometimes|in:Crack,Discoloration,Mold,Scratch,Tear,Other',
            'observedDamagesNotes' => 'required_if:observedDamages,Other|nullable|string',
            'previousRepairs' => 'nullable|string',
            'imageUrl' => 'nullable|string|max:255',
        ]);

        $report->update($request->all());

        return response()->json($report->load(['item', 'user']));
    }

    public function submit(Request $request, $id)
    {
        $report = ConditionReport::findOrFail($id);
        $report->status = 'Verified';
        $report->save();

        return response()->json($report);
    }

    public function approve(Request $request, $id)
    {
        $report = ConditionReport::findOrFail($id);

        if ($report->status !== 'Pending') {
            return response()->json(['message' => 'Only pending reports can be approved.'], 403);
        }

        $report->status = 'Approved';
        $report->save();

        return response()->json($report->load(['item', 'user']));
    }

    public function reject(Request $request, $id)
    {
        $report = ConditionReport::findOrFail($id);

        if ($report->status !== 'Pending') {
            return response()->json(['message' => 'Only pending reports can be rejected.'], 403);
        }

        $request->validate([
            'notes' => 'required|string',
        ]);

        $report->status = 'Rejected';
        $report->notes = $request->notes;
        $report->save();

        return response()->json($report->load(['item', 'user']));
    }
}
